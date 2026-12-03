import { ArrowRightStartOnRectangleIcon, PaperAirplaneIcon, TrashIcon } from "@heroicons/react/16/solid";
import { Button, FormControl, FormHelperText, FormLabel, Input, Switch, Typography } from "@mui/joy";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ChangeEvent, useCallback, useState } from "react";

import { useEditSelfieContext, useJwtTokenContext } from "@/context";
import { deleteSelfie, getCoords, leaveSelfie } from "@/functions";
import { generateCoordinateNoise } from "@/functions/selfies/generate-coordinate-noise.function";
import { IEditSelfieCoords, ISelfieEdit } from "@/types";
import { apiBoolean } from "@/validators";

import { EditSelfieCustomUrl } from "./EditSelfieCustomUrl";
import { EditSelfieDescriptionField } from "./EditSelfieDescriptionField";
import { EditSelfieFormAutocomplete } from "./EditSelfieFormAutocomplete";
import { EditSelfieCoauthors } from "./EditSelfieFormCoauthors";
import { EditSelfieRandomizeCoords } from "./EditSelfieRandomizeCoords";

const MapViewer = dynamic(() => import("@/components/generic/map-viewer/MapViewer").then(m => m.MapViewer), {
  ssr: false,
});

interface EditSelfieFormFieldsProps {
  onPublish: () => any;
}

const EMPTY_COORDS = { lat: 0, lng: 0 } as const satisfies IEditSelfieCoords;

export const EditSelfieFormFields = ({ onPublish }: EditSelfieFormFieldsProps): JSX.Element => {
  const router = useRouter();
  const { api } = useJwtTokenContext();
  const { data, errors, setSelfieData, hasImages, markers } = useEditSelfieContext();
  const [mapCoords, setMapCoords] = useState<IEditSelfieCoords>({ lat: data.selfie.lat, lng: data.selfie.lng });
  const dateFromPicture: string | undefined = hasImages?.me ? data.images.me.date : data.images.lc.date;
  const isCreator = data.is_creator ?? true;
  const isPublic = apiBoolean(data.selfie.is_public);

  const handleValueChange = (key: keyof ISelfieEdit):
  ((event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void) => {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void =>
      setSelfieData({ [key]: event.target.value });
  };

  const handleUpdateCoords = useCallback((place: string, coords: IEditSelfieCoords = EMPTY_COORDS): void => {
    const newCoords = {
      lat: coords.lat || data.selfie.lat,
      lng: coords.lng || data.selfie.lng,
    };
    setSelfieData({ place, ...newCoords });
    setMapCoords(c => ({ c, ...newCoords }));
  }, [data.selfie.lat, data.selfie.lng, setSelfieData]);

  const handleUpdateRandomCoords = useCallback((maxDistanceMeters: number): void => {
    const [deltaLat, deltaLng] = generateCoordinateNoise(maxDistanceMeters, mapCoords.lat);

    const newLat = mapCoords.lat + deltaLat;
    const newLng = mapCoords.lng + deltaLng;

    setSelfieData(({ ...data.selfie, lat: newLat, lng: newLng }));
  }, [data.selfie, mapCoords.lat, mapCoords.lng, setSelfieData]);

  const handleDeleteSelfie = (): void => {
    deleteSelfie(api, { name: data.selfie.title, hash: data.selfie.hash }, _r => router.push("/new"));
  };

  const handleLeaveSelfie = (): void => {
    leaveSelfie(api, { title: data.selfie.title, hash: data.selfie.hash }, () => router.push("/dashboard"));
  };

  const handleSetPictureDate = (): void => {
    const secondsMultiplier = (new Date(dateFromPicture as string)).getFullYear() === 1970 ? 1000 : 1;
    const date = new Date((Number(dateFromPicture) * secondsMultiplier)).toISOString().split("T")[0];
    console.log("Using picture's date: ", dateFromPicture, date);
    // `hasImages` is not undefined
    setSelfieData({ date });
  };

  if (!hasImages) {
    return (
      <Typography
        level="h4"
        sx={{ marginX: "auto", paddingY: 10, color: "#ccc" }}
        className="text-inset-shadow"
      >
        Add images first
      </Typography>
    );
  }

  return (
    <form
      className="flex flex-col space-y-10"
      onSubmit={e => { e.preventDefault(); onPublish(); }}
    >
      <div className="flex flex-col space-y-10 lg:flex-row lg:space-x-10 lg:space-y-0 items-start">
        <div className="flex flex-col space-y-10 flex-1 w-full">
          <FormControl error={!!errors.title}>
            <FormLabel sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <span>title</span>
              <EditSelfieCustomUrl />
            </FormLabel>
            <Input
              value={data.selfie.title}
              onChange={handleValueChange("title")}
            />
            {errors.title && <FormHelperText>{errors.title}</FormHelperText>}
          </FormControl>
          <FormControl error={!!errors.subtitle}>
            <FormLabel>
              some words
            </FormLabel>
            <Input
              value={data.selfie.subtitle}
              onChange={handleValueChange("subtitle")}
            />
            {errors.subtitle && <FormHelperText>{errors.subtitle}</FormHelperText>}
          </FormControl>
        </div>
        <div className="flex flex-col space-y-10 flex-1 w-full">
          <FormControl error={!!errors.date}>
            <FormLabel sx={{ width: "100%", display: "flex", justifyContent: "space-between" }}>
              <span>date</span>
              <span className="fric space-x-4 subtle-hover">
                {
                  !!dateFromPicture &&
                  <a
                    role="button"
                    className="cursor-pointer hover:underline"
                    onClick={handleSetPictureDate}
                  >from picture
                  </a>
                }
                <a
                  role="button"
                  className="cursor-pointer hover:underline"
                  onClick={() => setSelfieData({ date: (new Date()).toISOString().split("T")[0] })}
                >
                  today
                </a>
              </span>
            </FormLabel>
            <Input
              value={data.selfie.date}
              onChange={handleValueChange("date")}
              type="date"
              sx={{ textAlign: "left" }}

            />
            {errors.date && <FormHelperText>{errors.date}</FormHelperText>}
          </FormControl>
          <FormControl error={!!errors.place}>
            <FormLabel sx={{ width: "100%" }}>
              place
              <div className="ml-auto text-xs flex gap-2 items-center">
                <pre className="subtle-hover">{getCoords(data.selfie)}</pre>

              </div>
            </FormLabel>
            <EditSelfieFormAutocomplete
              onUpdateCoords={handleUpdateCoords}
            />
            {!!(data.selfie.lat || data.selfie.lng) &&
              <div className="ml-auto">
                <EditSelfieRandomizeCoords onClick={handleUpdateRandomCoords} />
              </div>}
            {errors?.place && <FormHelperText>{errors.place}</FormHelperText>}
          </FormControl>
        </div>
      </div>
      <MapViewer
        className="relative overflow-hidden h-[40rem] w-full"
        markers={markers}
        style="streets"
        changeStyleOnDragTo="streets"
      />
      <EditSelfieCoauthors />
      <FormControl
        disabled={!isCreator}
        sx={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}
      >
        <div>
          <FormLabel>public</FormLabel>
          <FormHelperText>
            {
              isCreator
                ? (isPublic
                  ? "everyone can see this selfie, even without an account."
                  : "only you, your co-authors and your followers can see this selfie.")
                : "only the person who created this selfie can change who sees it."
            }
          </FormHelperText>
        </div>
        <Switch
          checked={isPublic}
          disabled={!isCreator}
          onChange={e => setSelfieData({ is_public: e.target.checked })}
        />
      </FormControl>
      <EditSelfieDescriptionField
        value={data.selfie.description}
        onChange={v => setSelfieData({ description: v })}
        error={errors.description}
      />

      <Button
        startDecorator={<PaperAirplaneIcon className="size-6" />}
        type="submit"
        variant="soft"
      >
        publish
      </Button>
      {
        isCreator
          ? (
            <Button
              startDecorator={<TrashIcon className="size-4" />}
              onClick={handleDeleteSelfie}
              variant="soft"
              color="danger"
              size="sm"
            >
              delete
            </Button>
          )
          : (
            <Button
              startDecorator={<ArrowRightStartOnRectangleIcon className="size-4" />}
              onClick={handleLeaveSelfie}
              variant="soft"
              color="danger"
              size="sm"
            >
              remove me from this post
            </Button>
          )
      }

    </form>
  );
};
