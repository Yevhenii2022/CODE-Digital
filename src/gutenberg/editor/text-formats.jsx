import * as React from "react";
import { registerFormatType, toggleFormat } from "@wordpress/rich-text";
import { RichTextToolbarButton } from "@wordpress/block-editor";
import { __ } from "@wordpress/i18n";

const MyCustomRobotoFormat = ({ isActive, value, onChange }) => {
  const onToggle = () => {
    onChange(
      toggleFormat(value, {
        type: "theme/roboto-font",
      })
    );
  };

  return (
    <RichTextToolbarButton
      icon="editor-textcolor"
      title={__("Roboto Font", "kd-text")}
      onClick={onToggle}
      isActive={isActive}
    />
  );
};

const MyCustomAnimation = ({ isActive, value, onChange }) => {
  const onToggle = () => {
    onChange(
      toggleFormat(value, {
        type: "theme/animation",
        attributes: {
          class: "anim-card _anim-items",
        },
      })
    );
  };

  return (
    <RichTextToolbarButton
      icon="editor-textcolor"
      title={__("Animation", "kd-text")}
      onClick={onToggle}
      isActive={isActive}
    />
  );
};

const MyCustomInlineButton = ({ isActive, value, onChange }) => {
  const onToggle = () => {
    onChange(
      toggleFormat(value, {
        type: "theme/kd-inline-button",
      })
    );
  };

  return (
    <RichTextToolbarButton
      icon="editor-textcolor" // You can choose an appropriate dashicon or use an SVG.
      title={__("Inline Button", "kd-text")} // Use your theme's text domain.
      onClick={onToggle}
      isActive={isActive}
    />
  );
};

const MyCustomTag = ({ isActive, value, onChange }) => {
  const onToggle = () => {
    onChange(
      toggleFormat(value, {
        type: "theme/kd-inline-tag",
      })
    );
  };

  return (
    <RichTextToolbarButton
      icon="editor-textcolor" // You can choose an appropriate dashicon or use an SVG.
      title={__("Inline tag", "kd-text")} // Use your theme's text domain.
      onClick={onToggle}
      isActive={isActive}
    />
  );
};

const MyCustomStickyRightText = ({ isActive, value, onChange }) => {
  const onToggle = () => {
    onChange(
      toggleFormat(value, {
        type: "theme/kd-text-right-sticky",
      })
    );
  };

  return (
    <RichTextToolbarButton
      icon="editor-textcolor" // You can choose an appropriate dashicon or use an SVG.
      title={__("Sticky Right Text", "kd-text")} // Use your theme's text domain.
      onClick={onToggle}
      isActive={isActive}
    />
  );
};

const MyCustomPhoneText = ({ isActive, value, onChange }) => {
  const onToggle = () => {
    onChange(
      toggleFormat(value, {
        type: "theme/kd-text-phone",
      })
    );
  };

  return (
    <RichTextToolbarButton
      icon="dashicons-phone" // You can choose an appropriate dashicon or use an SVG.
      title={__("Phone", "kd-text")} // Use your theme's text domain.
      onClick={onToggle}
      isActive={isActive}
    />
  );
};

const MyCustomEmailText = ({ isActive, value, onChange }) => {
  const onToggle = () => {
    onChange(
      toggleFormat(value, {
        type: "theme/kd-email-phone",
      })
    );
  };

  return (
    <RichTextToolbarButton
      icon="dashicons-phone" // You can choose an appropriate dashicon or use an SVG.
      title={__("Email", "kd-text")} // Use your theme's text domain.
      onClick={onToggle}
      isActive={isActive}
    />
  );
};

const MyCustomBorder = ({ isActive, value, onChange }) => {
  const onToggle = () => {
    onChange(
      toggleFormat(value, {
        type: "theme/border-yellow",
      })
    );
  };

  return (
    <RichTextToolbarButton
      icon="editor-textcolor" // You can choose an appropriate dashicon or use an SVG.
      title={__("Border Yellow", "kd-text")} // Use your theme's text domain.
      onClick={onToggle}
      isActive={isActive}
    />
  );
};

const MyCustomYellowText = ({ isActive, value, onChange }) => {
  const onToggle = () => {
    onChange(
      toggleFormat(value, {
        type: "theme/text-yellow",
      })
    );
  };

  return (
    <RichTextToolbarButton
      icon="editor-textcolor" // You can choose an appropriate dashicon or use an SVG.
      title={__("Yellow Text", "kd-text")} // Use your theme's text domain.
      onClick={onToggle}
      isActive={isActive}
    />
  );
};

registerFormatType("theme/kd-inline-tag", {
  title: __("Inline tag", "kd-text"), // Use your theme's text domain.
  tagName: "span",
  className: "inline-tag",
  edit: MyCustomTag,
});

registerFormatType("theme/roboto-font", {
  title: __("Roboto Font", "kd-text"), // Use your theme's text domain.
  tagName: "span",
  className: "custom-roboto-font",
  edit: MyCustomRobotoFormat,
});

registerFormatType("theme/animation", {
  title: __("Animation", "kd-text"), // Use your theme's text domain.
  tagName: "span",
  className: "anim-card",
  edit: MyCustomAnimation,
});

registerFormatType("theme/kd-inline-button", {
  title: __("Inline Button", "kd-text"), // Use your theme's text domain.
  tagName: "span",
  className: "inline-table-button",
  edit: MyCustomInlineButton,
});

registerFormatType("theme/kd-text-right-sticky", {
  title: __("Text sticky to right", "kd-text"), // Use your theme's text domain.
  tagName: "span",
  className: "text-sticky-right",
  edit: MyCustomStickyRightText,
});

registerFormatType("theme/kd-text-phone", {
  title: __("Phone", "kd-text"), // Use your theme's text domain.
  tagName: "span",
  className: "phone-link",
  edit: MyCustomPhoneText,
});

registerFormatType("theme/kd-email-phone", {
  title: __("Phone", "kd-text"), // Use your theme's text domain.
  tagName: "span",
  className: "email-link",
  edit: MyCustomEmailText,
});

registerFormatType("theme/border-yellow", {
  title: __("Border Yellow", "kd-text"), // Use your theme's text domain.
  tagName: "span",
  className: "border-yellow",
  edit: MyCustomBorder,
});

registerFormatType("theme/text-yellow", {
  title: __("Yellow Text", "kd-text"), // Use your theme's text domain.
  tagName: "span",
  className: "text-yellow",
  edit: MyCustomYellowText,
});
