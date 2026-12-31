"use client";

import { useState } from "react";
import { Button, Input, Modal, Textarea } from "@/components/ui";

export function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="forest" onClick={() => setOpen(true)}>
        Preview Modal Dialog
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Plant a gentle habit"
        description="A quiet space for adding a new daily ritual. This is a visual preview of the BLOOM dialog component."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Looks lovely
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-5">
          <Input
            name="preview-habit"
            label="Ritual name"
            placeholder="Morning sunlight & tea"
            hint="Small, repeatable moments grow the strongest roots."
          />
          <Textarea
            name="preview-note"
            label="Gentle intention"
            placeholder="Five quiet minutes by the window before checking my phone."
            rows={3}
          />
        </div>
      </Modal>
    </>
  );
}
