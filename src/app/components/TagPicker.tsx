import { Alert, Button, Chip } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { blue } from "@mui/material/colors";
import { generate } from "random-words";

const blueColor = blue[300];

interface TagPickerProps {
  fetchTags: (input: string) => Promise<string[]>; // the tags that will appear
  // as option to pick from
  //Currently that will be static tags user already picked
  //for some other discussion
  //Made async for the future, this will be used
  //in "community documentation project", and will be shared
  onChosenTags: (tags: string[]) => void;
  close: () => void;
  existingTags: string[]; // already chosen tags
  removeExistingTag: (tag: string) => void;
  tagsUploading: boolean;
}

const PROMOTE_TO_TAG_TIME = 3000;
const MAX_TAGS = 5;

export default function TagPicker({
  fetchTags,
  onChosenTags,
  close,
  existingTags,
  removeExistingTag,
  tagsUploading,
}: TagPickerProps) {
  const [tags, setTags] = useState<Set<string>>(new Set<string>());
  const inputRef = useRef<HTMLInputElement>(null);
  const [possibleTags, setPossibleTags] = useState<string[]>([]);
  let lastTimeout = useRef<number>();
  useEffect(() => {
    inputRef.current?.focus();
    const randomWords = generate(50);
  }, []);

  function Tag({
    value,
    existing,
    noClose,
  }: {
    value: string;
    existing: boolean;
    noClose?: boolean;
  }) {
    return (
      <Chip
        key={value}
        style={{ marginRight: "0.25rem", marginBottom: "0.25rem" }}
        label={value}
        color={existing ? "primary" : undefined}
        onClick={() => {
          if (!noClose) {
            return;
          }
          setTags(new Set([...tags, value]));
          if (inputRef.current) {
            inputRef.current.value = "";
            setPossibleTags([]);
          }
          if (lastTimeout.current) {
            clearTimeout(lastTimeout.current);
          }
        }}
        onDelete={
          noClose
            ? undefined
            : () => {
                if (!existing) {
                  tags.delete(value);
                  setTags(new Set(tags));
                } else {
                  removeExistingTag(value);
                }
              }
        }
      />
    );
  }

  async function handleEvent(input: string) {
    if (lastTimeout.current) {
      clearTimeout(lastTimeout.current);
    }

    if (input.length === 0) {
      setPossibleTags([]);
    }
    lastTimeout.current = window.setTimeout(async () => {
      if (!existingTags.includes(input) && input?.trim().length > 0) {
        tags.add(input.trim());
        const newTags = new Set(tags);
        setTags(newTags);
      }
      lastTimeout.current = undefined;
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      setPossibleTags([]);
    }, PROMOTE_TO_TAG_TIME);
    const _t = await fetchTags(input);
    console.log("Fetched tags: ", _t);
    const tgs = [..._t];
    const _possibleTags = tgs.filter((t) => !tags.has(t));
    console.log("Possible tags", _possibleTags);
    setPossibleTags(_possibleTags);
  }

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        margin: "1rem",
        flexDirection: "row",
      }}
    >
      <div style={{ flexDirection: "column", flex: 1 }}>
        {tags.size + existingTags.length <= MAX_TAGS ? null : (
          <Alert
            severity={"warning"}
          >{`You can't have more than ${MAX_TAGS} tags`}</Alert>
        )}
        <div
          style={{
            display: "flex",
            marginRight: "1rem",
            flexDirection: "row",
            flex: "1",
            border: 1,
            borderStyle: "solid",
            borderColor: blueColor,
            padding: "0.5rem",
          }}
        >
          <span key={"tags"}>
            {existingTags.map((t) => (
              <Tag key={t} value={t} existing={true} />
            ))}
            {[...tags].map((t) => (
              <Tag key={t} value={t} existing={false} />
            ))}
          </span>
          <input
            style={{ flex: "1", border: "none", outline: "none" }}
            key={"inputTags"}
            onChange={(ev) => handleEvent(ev.target.value)}
            ref={inputRef}
          ></input>
        </div>
        {possibleTags.length === 0 ? null : (
          <div key={"possibleTags"}>
            {possibleTags.map((t) => (
              <Tag key={t} value={t} existing={false} noClose={true} />
            ))}
          </div>
        )}
      </div>
      {tags.size + existingTags.length > MAX_TAGS ? null : (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignSelf: "flex-start",
            paddingTop: "0.5rem",
          }}
        >
          <Button
            style={{ marginLeft: "1rem" }}
            variant={"contained"}
            onClick={() => {
              onChosenTags([...tags]);
            }}
            disabled={tagsUploading}
          >
            Add
          </Button>
          <Button
            style={{ marginLeft: "1rem" }}
            variant={"outlined"}
            onClick={() => {
              close();
            }}
          >
            Close
          </Button>
        </div>
      )}
    </div>
  );
}
