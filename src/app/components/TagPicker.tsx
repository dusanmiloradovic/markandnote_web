import { Button, Chip } from "@mui/material";
import { useEffect, useRef, useState } from "react";

interface TagPickerProps {
  fetchExistingTags: (input: string) => Promise<string[]>;
  //Made async for the future, this will be used
  //in "community documentation project"
  onChosenTags: (tags: string[]) => void;
  close: () => void;
}

const PROMOTE_TO_TAG_TIME = 3000;

export default function TagPicker({
  fetchExistingTags,
  onChosenTags,
  close,
}: TagPickerProps) {
  const [tags, setTags] = useState<Set<string>>(new Set<string>());
  const [existingTags, setExistingTags] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function Tag({ value }: { value: string }) {
    return (
      <Chip
        label={value}
        onDelete={() => {
          tags.delete(value);
          setTags(new Set(tags));
        }}
      />
    );
  }

  let lastTimeout = useRef<number>();

  async function handleEvent(input: string) {
    if (lastTimeout.current) {
      clearTimeout(lastTimeout.current);
    }

    lastTimeout.current = window.setTimeout(async () => {
      tags.add(input);
      const newTags = new Set(tags);
      setTags(newTags);
      lastTimeout.current = undefined;
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }, PROMOTE_TO_TAG_TIME);
    const t = await fetchExistingTags(input);
    setExistingTags(t);
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap", margin: "1rem" }}>
      <span key={"tags"}>
        {[...tags].map((t) => (
          <Tag key={t} value={t} />
        ))}
      </span>
      <input
        key={"inputTags"}
        onChange={(ev) => handleEvent(ev.target.value)}
        ref={inputRef}
      ></input>
      <Button
        style={{ marginLeft: "1rem" }}
        variant={"contained"}
        onClick={() => {
          onChosenTags([...tags]);
        }}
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
  );
}
