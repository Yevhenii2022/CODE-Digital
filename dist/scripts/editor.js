/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "./src/gutenberg/editor/index.js");
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/gutenberg/editor/border-block/index.jsx":
/*!*****************************************************!*\
  !*** ./src/gutenberg/editor/border-block/index.jsx ***!
  \*****************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }




Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])('kd/border-block', {
  title: 'Border Block',
  description: 'A custom block that allows adding a border with configurable color and radius.',
  category: 'layout',
  icon: 'admin-customizer',
  // Choose an appropriate dashicon
  supports: {
    color: {
      // This enables color settings in block supports
      background: false,
      textColor: false,
      gradients: false,
      linkColor: false
    }
  },
  attributes: {
    borderColor: {
      type: 'string',
      default: '#000000' // Default border color
    },
    borderRadius: {
      type: 'number',
      default: 5 // Default border radius in pixels
    }
  },
  edit: function edit(_ref) {
    var attributes = _ref.attributes,
      setAttributes = _ref.setAttributes;
    var borderColor = attributes.borderColor,
      borderRadius = attributes.borderRadius;
    var blockProps = Object(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["useBlockProps"])();
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", _extends({}, blockProps, {
      style: {
        borderColor: borderColor,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderRadius: borderRadius + 'px'
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InspectorControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["PanelBody"], {
      title: "Border Settings"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["ColorPicker"], {
      color: borderColor,
      onChangeComplete: function onChangeComplete(newColor) {
        return setAttributes({
          borderColor: newColor.hex
        });
      },
      disableAlpha: true
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["RangeControl"], {
      label: "Border Radius",
      value: borderRadius,
      onChange: function onChange(newRadius) {
        return setAttributes({
          borderRadius: newRadius
        });
      },
      min: 0,
      max: 50
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], null));
  },
  save: function save(_ref2) {
    var attributes = _ref2.attributes;
    var borderColor = attributes.borderColor,
      borderRadius = attributes.borderRadius;
    var blockProps = _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["useBlockProps"].save();
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", _extends({}, blockProps, {
      style: {
        borderColor: borderColor,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderRadius: borderRadius + 'px'
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
});

/***/ }),

/***/ "./src/gutenberg/editor/buttons/index.jsx":
/*!************************************************!*\
  !*** ./src/gutenberg/editor/buttons/index.jsx ***!
  \************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);



var addCircleToButton = function addCircleToButton(saveElement, blockType, attributes) {
  if (blockType.name !== 'core/button' || !attributes.className || !attributes.className.includes('is-style-yellow-fill') && !attributes.className.includes('is-style-yellow-outline')) {
    return saveElement;
  }
  var newContent = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
    className: "circle"
  }), saveElement.props.children);
  return Object(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__["createElement"])(saveElement.type, saveElement.props, newContent);
};
Object(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__["addFilter"])('blocks.getSaveElement', 'kd/add-circle-to-button', addCircleToButton);

/***/ }),

/***/ "./src/gutenberg/editor/clutch/index.jsx":
/*!***********************************************!*\
  !*** ./src/gutenberg/editor/clutch/index.jsx ***!
  \***********************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./index.scss */ "./src/gutenberg/editor/clutch/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_3__);




var BLOCK_NAME = 'kd/clutch';
var HTML_BLOCK_TEMPLATE = [['core/html'], ['core/html'], ['core/html'], ['core/html']];
var config = {
  title: 'Clutch',
  icon: 'editor-code',
  category: 'layout',
  supports: {
    customClassName: false,
    className: false,
    align: false,
    html: false,
    anchor: false,
    reusable: true
  },
  attributes: {},
  edit: function edit() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "clutch"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      allowedBlocks: ['core/html'],
      template: HTML_BLOCK_TEMPLATE,
      templateLock: false
    }));
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "clutch"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/clutch/index.scss":
/*!************************************************!*\
  !*** ./src/gutenberg/editor/clutch/index.scss ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./src/gutenberg/editor/countdown-timer/index.jsx":
/*!********************************************************!*\
  !*** ./src/gutenberg/editor/countdown-timer/index.jsx ***!
  \********************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);




var BLOCK_NAME = 'custom/countdown-timer';
var CountdownBlock = {
  title: 'Countdown Timer',
  icon: 'clock',
  category: 'widgets',
  keywords: ['countdown', 'timer', 'clock'],
  supports: {},
  attributes: {
    year: {
      type: 'string',
      default: '2024'
    },
    month: {
      type: 'string',
      default: '10'
    },
    day: {
      type: 'string',
      default: '1'
    },
    hour: {
      type: 'string',
      default: '14'
    },
    minute: {
      type: 'string',
      default: '0'
    },
    second: {
      type: 'string',
      default: '0'
    }
  },
  edit: function edit(props) {
    var attributes = props.attributes,
      setAttributes = props.setAttributes;
    var year = attributes.year,
      month = attributes.month,
      day = attributes.day,
      hour = attributes.hour,
      minute = attributes.minute,
      second = attributes.second;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InspectorControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["PanelBody"], {
      title: "Countdown Settings"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: "Year",
      value: year,
      onChange: function onChange(value) {
        return setAttributes({
          year: value
        });
      },
      type: "text"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: "Month",
      value: month,
      onChange: function onChange(value) {
        return setAttributes({
          month: value
        });
      },
      type: "text"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: "Day",
      value: day,
      onChange: function onChange(value) {
        return setAttributes({
          day: value
        });
      },
      type: "text"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: "Hour",
      value: hour,
      onChange: function onChange(value) {
        return setAttributes({
          hour: value
        });
      },
      type: "text"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: "Minute",
      value: minute,
      onChange: function onChange(value) {
        return setAttributes({
          minute: value
        });
      },
      type: "text"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: "Second",
      value: second,
      onChange: function onChange(value) {
        return setAttributes({
          second: value
        });
      },
      type: "text"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", null, "Countdown Timer: ".concat(year, "/").concat(month, "/").concat(day, " ").concat(hour, ":").concat(minute, ":").concat(second))));
  },
  save: function save(props) {
    var attributes = props.attributes;
    var year = attributes.year,
      month = attributes.month,
      day = attributes.day,
      hour = attributes.hour,
      minute = attributes.minute,
      second = attributes.second;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "countdown-timer",
      "data-year": year,
      "data-month": month,
      "data-day": day,
      "data-hour": hour,
      "data-minute": minute,
      "data-second": second
    }));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, CountdownBlock);

/***/ }),

/***/ "./src/gutenberg/editor/expanded-text/expanded-text.jsx":
/*!**************************************************************!*\
  !*** ./src/gutenberg/editor/expanded-text/expanded-text.jsx ***!
  \**************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _hidden_text__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./hidden-text */ "./src/gutenberg/editor/expanded-text/hidden-text.jsx");
/* harmony import */ var _visible_text__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./visible-text */ "./src/gutenberg/editor/expanded-text/visible-text.jsx");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./index.scss */ "./src/gutenberg/editor/expanded-text/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_7__);








Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])('klik/expanded-text', {
  title: 'Expanded Text',
  icon: 'editor-expand',
  category: 'text',
  keywords: ['expanded'],
  supports: {
    customClassName: true,
    className: true,
    align: true,
    html: true,
    anchor: true,
    reusable: true
  },
  attributes: {
    instanceId: {
      type: 'string'
    },
    hideButtonTitle: {
      type: 'string',
      default: 'Hide'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var hideButtonTitle = attributes.hideButtonTitle;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InspectorControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_4__["PanelBody"], {
      title: "Settings"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_4__["TextControl"], {
      label: "Hide Button Title",
      value: hideButtonTitle,
      onChange: function onChange(value) {
        return setAttributes({
          hideButtonTitle: value
        });
      }
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      template: [[_visible_text__WEBPACK_IMPORTED_MODULE_6__["BLOCK_NAME"], {}], [_hidden_text__WEBPACK_IMPORTED_MODULE_5__["BLOCK_NAME"], {}], ['core/button', {
        className: 'show-hidden-p',
        text: 'Read more'
      }]],
      templateLock: 'true'
    }));
  },
  save: function save(props) {
    var hideButtonTitle = props.attributes.hideButtonTitle;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'expanded-section',
      "data-hideBtnTitle": hideButtonTitle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
});

/***/ }),

/***/ "./src/gutenberg/editor/expanded-text/hidden-text.jsx":
/*!************************************************************!*\
  !*** ./src/gutenberg/editor/expanded-text/hidden-text.jsx ***!
  \************************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");




var BLOCK_NAME = 'klik/expanded-hidden-text';
var config = {
  title: 'Hidden text',
  icon: 'hidden',
  category: 'text',
  parent: ['klik/expanded-text'],
  supports: {
    customClassName: true,
    className: true,
    align: true,
    html: true,
    anchor: true,
    reusable: true
  },
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'wrapper'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("h2", null, "Hidden text:"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      template: [['core/paragraph', {
        placeholder: 'Enter hidden content...'
      }]],
      templateLock: false
    }));
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "hidden-p"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/expanded-text/index.js":
/*!*****************************************************!*\
  !*** ./src/gutenberg/editor/expanded-text/index.js ***!
  \*****************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _expanded_text__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./expanded-text */ "./src/gutenberg/editor/expanded-text/expanded-text.jsx");
/* harmony import */ var _hidden_text__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./hidden-text */ "./src/gutenberg/editor/expanded-text/hidden-text.jsx");
/* harmony import */ var _visible_text__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./visible-text */ "./src/gutenberg/editor/expanded-text/visible-text.jsx");




/***/ }),

/***/ "./src/gutenberg/editor/expanded-text/index.scss":
/*!*******************************************************!*\
  !*** ./src/gutenberg/editor/expanded-text/index.scss ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./src/gutenberg/editor/expanded-text/visible-text.jsx":
/*!*************************************************************!*\
  !*** ./src/gutenberg/editor/expanded-text/visible-text.jsx ***!
  \*************************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");




var BLOCK_NAME = 'klik/expanded-visible-text';
var config = {
  title: 'Visible text',
  icon: 'visibility',
  category: 'text',
  parent: ['klik/expanded-text'],
  supports: {
    customClassName: true,
    className: true,
    align: true,
    html: true,
    anchor: true,
    reusable: true
  },
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'wrapper'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("h2", null, "Visible text:"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      template: [['core/paragraph', {
        placeholder: 'Enter visible content...'
      }]],
      templateLock: false
    }));
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null);
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/faq-block/faq.jsx":
/*!************************************************!*\
  !*** ./src/gutenberg/editor/faq-block/faq.jsx ***!
  \************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");




var BLOCK_NAME = 'hope/faq-item';
var config = {
  title: 'FAQ Item',
  icon: 'book-alt',
  category: 'sections',
  parent: ['kd/faq-items'],
  keywords: ['faqs'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    },
    question: {
      type: 'string',
      source: 'text'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var question = attributes.question;
    var divStyle = {
      padding: '15px',
      border: '1px solid #0081c9',
      margin: '10px 0'
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      style: divStyle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"], {
      key: "question",
      tagName: "h4",
      value: question,
      allowedFormats: [],
      placeholder: "Question...",
      onChange: function onChange(value) {
        return setAttributes({
          question: value
        });
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], null));
  },
  save: function save(props) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'faq-block-item'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "question"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"].Content, {
      value: props.attributes.question
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "answer"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null)));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/faq-block/faqs.jsx":
/*!*************************************************!*\
  !*** ./src/gutenberg/editor/faq-block/faqs.jsx ***!
  \*************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");
/* harmony import */ var _faq__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./faq */ "./src/gutenberg/editor/faq-block/faq.jsx");





var BLOCK_NAME = 'kd/faq-items';
var config = {
  title: 'FAQ',
  icon: 'editor-help',
  category: 'sections',
  keywords: ['faqs'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      allowedBlocks: [_faq__WEBPACK_IMPORTED_MODULE_4__["BLOCK_NAME"]],
      template: [[_faq__WEBPACK_IMPORTED_MODULE_4__["BLOCK_NAME"], {}]]
    });
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'faq-block'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/faq-block/index.js":
/*!*************************************************!*\
  !*** ./src/gutenberg/editor/faq-block/index.js ***!
  \*************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _faqs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./faqs */ "./src/gutenberg/editor/faq-block/faqs.jsx");
/* harmony import */ var _faq__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./faq */ "./src/gutenberg/editor/faq-block/faq.jsx");



/***/ }),

/***/ "./src/gutenberg/editor/filtered-post-type/index.jsx":
/*!***********************************************************!*\
  !*** ./src/gutenberg/editor/filtered-post-type/index.jsx ***!
  \***********************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_4__);





Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])('kd/filtered-post-type', {
  apiVersion: 2,
  title: 'Filtered Post Type',
  category: 'widgets',
  attributes: {
    postType: {
      type: 'string',
      default: 'post'
    }
  },
  edit: function edit(_ref) {
    var attributes = _ref.attributes,
      setAttributes = _ref.setAttributes;
    var blockProps = Object(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["useBlockProps"])();
    var postType = attributes.postType;
    var posts = Object(_wordpress_data__WEBPACK_IMPORTED_MODULE_4__["useSelect"])(function (select) {
      return select('core').getEntityRecords('postType', postType, {
        per_page: '10'
      });
    }, [postType]);
    // Fetch available post types
    var postTypes = Object(_wordpress_data__WEBPACK_IMPORTED_MODULE_4__["useSelect"])(function (select) {
      return select('core').getPostTypes({
        per_page: -1
      });
    }, []);
    var postTypeOptions = postTypes && postTypes.map(function (type) {
      return {
        label: type.name,
        value: type.slug
      };
    }).filter(function (type) {
      return type.value !== 'attachment';
    }); // Exclude 'attachment' post type
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", blockProps, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InspectorControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["PanelBody"], {
      title: "Query Settings"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["SelectControl"], {
      label: "Post Type",
      value: postType,
      options: postTypeOptions,
      onChange: function onChange(value) {
        return setAttributes({
          postType: value
        });
      }
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("ul", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("h2", null, "Filtered Post Type"), posts && posts.map(function (post) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("li", {
        key: post.id
      }, post.title.rendered);
    })));
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null);
  } // Dynamic block, rendered in PHP.
});

/***/ }),

/***/ "./src/gutenberg/editor/fixed-scrollable-block/container.jsx":
/*!*******************************************************************!*\
  !*** ./src/gutenberg/editor/fixed-scrollable-block/container.jsx ***!
  \*******************************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");




var BLOCK_NAME = 'kd/fixed-scrollable-block-item-container';
var config = {
  title: 'Scrollable block item container',
  icon: 'book-alt',
  category: 'sections',
  parent: ['kd/fixed-scrollable-block'],
  keywords: ['Scrollable block item'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    var divStyle = {
      padding: '15px',
      border: '1px solid #fff',
      margin: '10px 0',
      borderRadius: '20px;'
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      style: divStyle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], null));
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'scrollable-block-item-container'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/fixed-scrollable-block/index.js":
/*!**************************************************************!*\
  !*** ./src/gutenberg/editor/fixed-scrollable-block/index.js ***!
  \**************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wrapper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./wrapper */ "./src/gutenberg/editor/fixed-scrollable-block/wrapper.jsx");
/* harmony import */ var _item__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./item */ "./src/gutenberg/editor/fixed-scrollable-block/item.jsx");
/* harmony import */ var _container__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./container */ "./src/gutenberg/editor/fixed-scrollable-block/container.jsx");




/***/ }),

/***/ "./src/gutenberg/editor/fixed-scrollable-block/item.jsx":
/*!**************************************************************!*\
  !*** ./src/gutenberg/editor/fixed-scrollable-block/item.jsx ***!
  \**************************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");




var BLOCK_NAME = 'kd/fixed-scrollable-block-item';
var config = {
  title: 'Scrollable block item',
  icon: 'book-alt',
  category: 'sections',
  parent: ['kd/fixed-scrollable-block', 'kd/fixed-scrollable-block-item-container'],
  keywords: ['Scrollable block item'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    var divStyle = {
      padding: '15px',
      border: '1px solid #fff',
      margin: '10px 0',
      borderRadius: '20px;'
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      style: divStyle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], null));
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'scrollable-block-item'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/fixed-scrollable-block/wrapper.jsx":
/*!*****************************************************************!*\
  !*** ./src/gutenberg/editor/fixed-scrollable-block/wrapper.jsx ***!
  \*****************************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");
/* harmony import */ var _item__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./item */ "./src/gutenberg/editor/fixed-scrollable-block/item.jsx");
/* harmony import */ var _container__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./container */ "./src/gutenberg/editor/fixed-scrollable-block/container.jsx");






var BLOCK_NAME = 'kd/fixed-scrollable-block';
var config = {
  title: 'Fixed scrollable block',
  icon: 'image-flip-vertical',
  category: 'sections',
  keywords: ['fFixed scrollable block'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    },
    blockTitle: {
      type: 'string'
    },
    blockDescription: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var blockTitle = attributes.blockTitle,
      blockDescription = attributes.blockDescription;
    var divStyle = {
      padding: '15px',
      border: '1px solid #fff',
      margin: '10px 0'
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      style: divStyle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"], {
      tagName: "h2",
      key: "blockTitle",
      value: blockTitle,
      placeholder: "Block Title",
      onChange: function onChange(value) {
        return setAttributes({
          blockTitle: value
        });
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"], {
      tagName: "p",
      key: "blockDescription",
      value: blockDescription,
      placeholder: "Block Description",
      onChange: function onChange(value) {
        return setAttributes({
          blockDescription: value
        });
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      allowedBlocks: [_item__WEBPACK_IMPORTED_MODULE_4__["BLOCK_NAME"], _container__WEBPACK_IMPORTED_MODULE_5__["BLOCK_NAME"]],
      template: [[_item__WEBPACK_IMPORTED_MODULE_4__["BLOCK_NAME"], {}]]
    }));
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'scrollable-block'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "container scrollable-block-container"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null)));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/funnel-section/index.jsx":
/*!*******************************************************!*\
  !*** ./src/gutenberg/editor/funnel-section/index.jsx ***!
  \*******************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./index.scss */ "./src/gutenberg/editor/funnel-section/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_4__);
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }





var BLOCK_NAME = 'kd/section-funnel';
var config = {
  title: 'Funnel Animation Section',
  icon: 'embed-photo',
  category: 'sections',
  keywords: ['funnel', 'section'],
  supports: {
    customClassName: false,
    className: false,
    align: false,
    html: false,
    anchor: false,
    reusable: false
  },
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], null));
  },
  save: function save() {
    var imageBasePath = '/wp-content/themes/klikdigital-theme/src/images';
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "scrolling-funnel"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "container"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "leads",
      id: "funnel-leads"
    }, _toConsumableArray(Array(7).keys()).map(function (i) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
        key: i,
        src: "".concat(imageBasePath, "/svg/lead.svg"),
        alt: "lead-".concat(i + 1)
      });
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "funnel",
      id: "funnel"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
      src: "".concat(imageBasePath, "/funnel.png"),
      alt: "funnel"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "coins"
    }, _toConsumableArray(Array(4).keys()).map(function (i) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
        key: i,
        src: "".concat(imageBasePath, "/svg/coin.svg"),
        alt: "coin-".concat(i + 1)
      });
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "inner_block"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null)));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/funnel-section/index.scss":
/*!********************************************************!*\
  !*** ./src/gutenberg/editor/funnel-section/index.scss ***!
  \********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./src/gutenberg/editor/index.js":
/*!***************************************!*\
  !*** ./src/gutenberg/editor/index.js ***!
  \***************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _border_block__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./border-block */ "./src/gutenberg/editor/border-block/index.jsx");
/* harmony import */ var _buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./buttons */ "./src/gutenberg/editor/buttons/index.jsx");
/* harmony import */ var _clutch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./clutch */ "./src/gutenberg/editor/clutch/index.jsx");
/* harmony import */ var _countdown_timer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./countdown-timer */ "./src/gutenberg/editor/countdown-timer/index.jsx");
/* harmony import */ var _expanded_text__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./expanded-text */ "./src/gutenberg/editor/expanded-text/index.js");
/* harmony import */ var _faq_block__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./faq-block */ "./src/gutenberg/editor/faq-block/index.js");
/* harmony import */ var _filtered_post_type__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./filtered-post-type */ "./src/gutenberg/editor/filtered-post-type/index.jsx");
/* harmony import */ var _fixed_scrollable_block__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./fixed-scrollable-block */ "./src/gutenberg/editor/fixed-scrollable-block/index.js");
/* harmony import */ var _funnel_section__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./funnel-section */ "./src/gutenberg/editor/funnel-section/index.jsx");
/* harmony import */ var _latest_post_type__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./latest-post-type */ "./src/gutenberg/editor/latest-post-type/index.jsx");
/* harmony import */ var _media_and_text__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./media-and-text */ "./src/gutenberg/editor/media-and-text/index.jsx");
/* harmony import */ var _our_team__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./our-team */ "./src/gutenberg/editor/our-team/index.js");
/* harmony import */ var _peoples__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./peoples */ "./src/gutenberg/editor/peoples/index.js");
/* harmony import */ var _phone_video_wrapper__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./phone-video-wrapper */ "./src/gutenberg/editor/phone-video-wrapper/index.jsx");
/* harmony import */ var _portfolio__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./portfolio */ "./src/gutenberg/editor/portfolio/index.js");
/* harmony import */ var _running_line__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./running-line */ "./src/gutenberg/editor/running-line/index.jsx");
/* harmony import */ var _section_default__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./section-default */ "./src/gutenberg/editor/section-default/index.jsx");
/* harmony import */ var _services_block__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./services-block */ "./src/gutenberg/editor/services-block/index.js");
/* harmony import */ var _sidebar__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./sidebar */ "./src/gutenberg/editor/sidebar/index.jsx");
/* harmony import */ var _text_formats__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./text-formats */ "./src/gutenberg/editor/text-formats.jsx");
/* harmony import */ var _video_popup__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./video-popup */ "./src/gutenberg/editor/video-popup/index.js");
/* harmony import */ var _why_choose_block__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./why-choose-block */ "./src/gutenberg/editor/why-choose-block/index.js");
/* harmony import */ var _swiper_slider__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./swiper-slider */ "./src/gutenberg/editor/swiper-slider/index.jsx");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./index.scss */ "./src/gutenberg/editor/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_23___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_23__);
// Blocks
























// Style


/***/ }),

/***/ "./src/gutenberg/editor/index.scss":
/*!*****************************************!*\
  !*** ./src/gutenberg/editor/index.scss ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./src/gutenberg/editor/latest-post-type/index.jsx":
/*!*********************************************************!*\
  !*** ./src/gutenberg/editor/latest-post-type/index.jsx ***!
  \*********************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_4__);





Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])('kd/query-loop', {
  apiVersion: 2,
  title: 'Custom Query Loop',
  category: 'widgets',
  attributes: {
    numberOfPosts: {
      type: 'number',
      default: 1
    },
    postType: {
      type: 'string',
      default: 'post'
    },
    templateChoice: {
      type: 'string',
      default: 'default'
    },
    webinarTemplateChoice: {
      type: 'string',
      default: 'default'
    }
  },
  edit: function edit(_ref) {
    var attributes = _ref.attributes,
      setAttributes = _ref.setAttributes;
    var blockProps = Object(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["useBlockProps"])();
    var numberOfPosts = attributes.numberOfPosts,
      postType = attributes.postType,
      templateChoice = attributes.templateChoice,
      webinarTemplateChoice = attributes.webinarTemplateChoice;
    var posts = Object(_wordpress_data__WEBPACK_IMPORTED_MODULE_4__["useSelect"])(function (select) {
      return select('core').getEntityRecords('postType', postType, {
        per_page: numberOfPosts
      });
    }, [numberOfPosts, postType]);
    // Fetch available post types
    var postTypes = Object(_wordpress_data__WEBPACK_IMPORTED_MODULE_4__["useSelect"])(function (select) {
      return select('core').getPostTypes({
        per_page: -1
      });
    }, []);
    var postTypeOptions = postTypes && postTypes.map(function (type) {
      return {
        label: type.name,
        value: type.slug
      };
    }).filter(function (type) {
      return type.value !== 'attachment';
    }); // Exclude 'attachment' post type
    var webinarTemplateOptions = [{
      label: 'Upcoming webinar',
      value: 'upcoming-webinar'
    }, {
      label: 'Latest webinars',
      value: 'latest-webinars'
    }, {
      label: 'Simple webinar block',
      value: 'simple-webinar-block'
    }];
    var templateOptions = [{
      label: 'Default',
      value: 'default'
    }, {
      label: 'Default without title',
      value: 'default-without-title'
    }, {
      label: 'Big First Preview',
      value: 'big-first-preview'
    }];
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", blockProps, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InspectorControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["PanelBody"], {
      title: "Query Settings"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: "Number of Posts",
      value: numberOfPosts,
      onChange: function onChange(value) {
        return setAttributes({
          numberOfPosts: parseInt(value, 10) || 1
        });
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["SelectControl"], {
      label: "Post Type",
      value: postType,
      options: postTypeOptions,
      onChange: function onChange(value) {
        return setAttributes({
          postType: value
        });
      }
    }), postType === 'webinar' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["SelectControl"], {
      label: "Choose Webinar Block Template",
      value: webinarTemplateChoice,
      options: webinarTemplateOptions,
      onChange: function onChange(value) {
        return setAttributes({
          webinarTemplateChoice: value
        });
      }
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["SelectControl"], {
      label: "Choose Template",
      value: templateChoice,
      options: templateOptions,
      onChange: function onChange(value) {
        return setAttributes({
          templateChoice: value
        });
      }
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("ul", null, posts && posts.map(function (post) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("li", {
        key: post.id
      }, post.title.rendered);
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      template: ['core/button'],
      allowedBlocks: ['core/button']
    }));
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null);
  } // Dynamic block, rendered in PHP.
});

/***/ }),

/***/ "./src/gutenberg/editor/media-and-text/index.jsx":
/*!*******************************************************!*\
  !*** ./src/gutenberg/editor/media-and-text/index.jsx ***!
  \*******************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_4__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : String(i); }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }






// BlockEdit filter
Object(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__["addFilter"])('editor.BlockEdit', 'kd/custom-media-text', function (BlockEdit) {
  var CustomButtonBlockEdit = function CustomButtonBlockEdit(props) {
    if (props.name === 'core/media-text') {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](BlockEdit, props), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__["InspectorControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["PanelBody"], {
        title: "Additional Settings",
        initialOpen: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["ToggleControl"], {
        label: "Is Media sticky?",
        checked: props.attributes.isMediaSticky,
        onChange: function onChange(value) {
          return props.setAttributes({
            isMediaSticky: value
          });
        }
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["ToggleControl"], {
        label: "Hide Media on mobile?",
        checked: props.attributes.hideMediaOnMobile,
        onChange: function onChange(value) {
          return props.setAttributes({
            hideMediaOnMobile: value
          });
        }
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["ToggleControl"], {
        label: "Pulsing video button?",
        checked: props.attributes.pulsingVideoButton,
        onChange: function onChange(value) {
          return props.setAttributes({
            pulsingVideoButton: value
          });
        }
      }))));
    }
    return Object(_wordpress_element__WEBPACK_IMPORTED_MODULE_4__["createElement"])(BlockEdit, props);
  };
  CustomButtonBlockEdit.displayName = 'CustomButtonBlockEdit';
  return CustomButtonBlockEdit;
});
Object(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__["addFilter"])('blocks.registerBlockType', 'kd/custom-media-text', function (settings) {
  if (settings.name === 'core/media-text') {
    settings.attributes = _objectSpread(_objectSpread({}, settings.attributes), {}, {
      isMediaSticky: {
        type: 'boolean',
        default: false
      },
      hideMediaOnMobile: {
        type: 'boolean',
        default: false
      },
      pulsingVideoButton: {
        type: 'boolean',
        default: false
      }
    });
  }
  return settings;
});

// Add data attributes to the block's save element
Object(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__["addFilter"])('blocks.getSaveElement', 'kd/custom-media-text-save', function (element, blockType, attributes) {
  if (blockType.name === 'core/media-text') {
    var isMediaSticky = attributes.isMediaSticky,
      hideMediaOnMobile = attributes.hideMediaOnMobile,
      pulsingVideoButton = attributes.pulsingVideoButton;
    var extraProps = {
      'data-is-image-sticky': isMediaSticky ? 'true' : 'false',
      'data-hide-media-on-mobile': hideMediaOnMobile ? 'true' : 'false',
      'data-pulsing-video-button': pulsingVideoButton ? 'true' : 'false'
    };
    return Object(_wordpress_element__WEBPACK_IMPORTED_MODULE_4__["createElement"])(element.type, _objectSpread(_objectSpread({}, element.props), extraProps), element.props.children);
  }
  return element;
});

/***/ }),

/***/ "./src/gutenberg/editor/our-team/index.js":
/*!************************************************!*\
  !*** ./src/gutenberg/editor/our-team/index.js ***!
  \************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _team_items__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./team-items */ "./src/gutenberg/editor/our-team/team-items.jsx");
/* harmony import */ var _team_item__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./team-item */ "./src/gutenberg/editor/our-team/team-item.jsx");



/***/ }),

/***/ "./src/gutenberg/editor/our-team/index.scss":
/*!**************************************************!*\
  !*** ./src/gutenberg/editor/our-team/index.scss ***!
  \**************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./src/gutenberg/editor/our-team/team-item.jsx":
/*!*****************************************************!*\
  !*** ./src/gutenberg/editor/our-team/team-item.jsx ***!
  \*****************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");




var BLOCK_NAME = 'kd/team-item';
var PERSON_TEMPLATE = [['core/image', {}], ['core/paragraph', {
  placeholder: 'Name'
}], ['core/paragraph', {
  placeholder: 'Position'
}]];
var config = {
  title: 'Person',
  icon: 'book-alt',
  category: 'sections',
  parent: ['kd/team-items'],
  keywords: ['teams'],
  supports: {
    customClassName: false,
    className: false,
    align: false,
    html: false,
    anchor: false,
    reusable: true
  },
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      template: PERSON_TEMPLATE,
      templateLock: "all"
    });
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'team-item'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/our-team/team-items.jsx":
/*!******************************************************!*\
  !*** ./src/gutenberg/editor/our-team/team-items.jsx ***!
  \******************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./index.scss */ "./src/gutenberg/editor/our-team/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _team_item__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./team-item */ "./src/gutenberg/editor/our-team/team-item.jsx");






var BLOCK_NAME = 'kd/team-items';
var config = {
  title: 'Our team',
  icon: 'buddicons-groups',
  category: 'sections',
  keywords: ['faqs'],
  supports: {
    customClassName: false,
    className: false,
    align: false,
    html: false
  },
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      allowedBlocks: [_team_item__WEBPACK_IMPORTED_MODULE_5__["BLOCK_NAME"]],
      orientation: "horizontal",
      template: [[_team_item__WEBPACK_IMPORTED_MODULE_5__["BLOCK_NAME"], {}]]
    });
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'team-items flex'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/peoples/index.js":
/*!***********************************************!*\
  !*** ./src/gutenberg/editor/peoples/index.js ***!
  \***********************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _peoples__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./peoples */ "./src/gutenberg/editor/peoples/peoples.jsx");
/* harmony import */ var _person__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./person */ "./src/gutenberg/editor/peoples/person.jsx");



/***/ }),

/***/ "./src/gutenberg/editor/peoples/index.scss":
/*!*************************************************!*\
  !*** ./src/gutenberg/editor/peoples/index.scss ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./src/gutenberg/editor/peoples/peoples.jsx":
/*!**************************************************!*\
  !*** ./src/gutenberg/editor/peoples/peoples.jsx ***!
  \**************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./index.scss */ "./src/gutenberg/editor/peoples/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _person__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./person */ "./src/gutenberg/editor/peoples/person.jsx");






var BLOCK_NAME = 'kd/peoples';
var config = {
  title: 'Peoples',
  icon: 'groups',
  category: 'sections',
  keywords: ['peoples'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      allowedBlocks: [_person__WEBPACK_IMPORTED_MODULE_5__["BLOCK_NAME"]],
      template: [[_person__WEBPACK_IMPORTED_MODULE_5__["BLOCK_NAME"], {}]]
    });
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'peoples-block'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/peoples/person.jsx":
/*!*************************************************!*\
  !*** ./src/gutenberg/editor/peoples/person.jsx ***!
  \*************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");





var BLOCK_NAME = 'kd/people-item';
var config = {
  title: 'Person',
  icon: 'admin-users',
  category: 'sections',
  parent: ['kd/peoples'],
  keywords: ['person'],
  supports: {
    customClassName: false,
    className: false,
    align: false,
    html: false,
    anchor: false,
    reusable: true
  },
  attributes: {
    instanceId: {
      type: 'string'
    },
    imageUrl: {
      type: 'string',
      default: ''
    },
    imageId: {
      type: 'number'
    },
    name: {
      type: 'string'
    },
    position: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_4__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var imageUrl = attributes.imageUrl,
      imageId = attributes.imageId,
      name = attributes.name,
      position = attributes.position;
    var onSelectImage = function onSelectImage(media) {
      setAttributes({
        imageUrl: media.url,
        imageId: media.id
      });
    };
    var divStyle = {
      padding: '15px',
      border: '1px solid #0081c9',
      margin: '10px 0'
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      style: divStyle
    }, imageUrl && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
      src: imageUrl,
      alt: name ? name : 'person'
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["MediaUploadCheck"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["MediaUpload"], {
      onSelect: onSelectImage,
      allowedTypes: ['image'],
      value: imageId,
      render: function render(_ref) {
        var open = _ref.open;
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["Button"], {
          isPrimary: true,
          onClick: open
        }, imageUrl ? 'Change image' : 'Upload Image');
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("br", null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("br", null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: "Name",
      value: name,
      onChange: function onChange(value) {
        return setAttributes({
          name: value
        });
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: "Position",
      value: position,
      onChange: function onChange(value) {
        return setAttributes({
          position: value
        });
      }
    }));
  },
  save: function save(props) {
    var attributes = props.attributes;
    var imageUrl = attributes.imageUrl,
      name = attributes.name,
      position = attributes.position;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'peoples-block-item'
    }, imageUrl && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
      src: imageUrl,
      alt: "developer"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "peoples-wrapper"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", {
      className: "name"
    }, name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", {
      className: "position"
    }, position)));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/phone-video-wrapper/index.jsx":
/*!************************************************************!*\
  !*** ./src/gutenberg/editor/phone-video-wrapper/index.jsx ***!
  \************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);





Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])('klik/phone-video-block', {
  title: 'Phone Video Block',
  icon: 'video-alt3',
  category: 'media',
  supports: {},
  attributes: {
    videoUrl: {
      type: 'string'
    },
    placeholderUrl: {
      type: 'string'
    },
    youtubeUrl: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    var attributes = props.attributes,
      setAttributes = props.setAttributes;
    var videoUrl = attributes.videoUrl,
      placeholderUrl = attributes.placeholderUrl,
      youtubeUrl = attributes.youtubeUrl;
    var onSelectVideo = function onSelectVideo(media) {
      setAttributes({
        videoUrl: media.url
      });
    };
    var onDeleteVideo = function onDeleteVideo() {
      setAttributes({
        videoUrl: null
      });
    };
    var onSelectPlaceholder = function onSelectPlaceholder(media) {
      setAttributes({
        placeholderUrl: media.url
      });
    };
    var onDeletePlaceholder = function onDeletePlaceholder() {
      setAttributes({
        placeholderUrl: null
      });
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InspectorControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["PanelBody"], {
      title: "Video Settings"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["MediaUpload"], {
      onSelect: onSelectVideo,
      allowedTypes: ['video'],
      value: videoUrl,
      render: function render(_ref) {
        var open = _ref.open;
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["Button"], {
          isPrimary: true,
          className: "components-button is-button is-default is-large",
          onClick: open
        }, !videoUrl ? 'Upload Placeholder Video' : 'Change Video'), videoUrl && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["Button"], {
          isDestructive: true,
          className: "components-button is-button is-default is-large",
          onClick: onDeleteVideo
        }, "Delete Video"));
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: "YouTube Video URL",
      value: youtubeUrl,
      onChange: function onChange(value) {
        return setAttributes({
          youtubeUrl: value
        });
      },
      placeholder: "Enter YouTube URL"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "custom-video-block-editor"
    }, placeholderUrl && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
      src: placeholderUrl,
      alt: "Placeholder",
      style: {
        width: '100%',
        marginTop: '10px'
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["MediaUpload"], {
      onSelect: onSelectPlaceholder,
      allowedTypes: ['image'],
      value: placeholderUrl,
      render: function render(_ref2) {
        var open = _ref2.open;
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["Button"], {
          isPrimary: true,
          className: "components-button is-button is-default is-large",
          onClick: open
        }, !placeholderUrl ? 'Upload Placeholder' : 'Change Placeholder'), placeholderUrl && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["Button"], {
          isDestructive: true,
          className: "components-button is-button is-default is-large",
          onClick: onDeletePlaceholder
        }, "Delete Placeholder"));
      }
    })));
  },
  save: function save(_ref3) {
    var attributes = _ref3.attributes;
    var videoUrl = attributes.videoUrl,
      placeholderUrl = attributes.placeholderUrl,
      youtubeUrl = attributes.youtubeUrl;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'phone-video-wrapper',
      style: {
        backgroundImage: placeholderUrl ? "url(".concat(placeholderUrl, ")") : 'none'
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("a", {
      href: youtubeUrl,
      "data-fancybox": true,
      "data-video": youtubeUrl,
      className: "phone-border"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "video-wrapper"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("video", {
      src: videoUrl,
      controls: false,
      autoPlay: true,
      muted: true,
      loop: true,
      playsInline: true,
      poster: placeholderUrl,
      style: {
        width: '100%'
      }
    })))));
  }
});

/***/ }),

/***/ "./src/gutenberg/editor/portfolio/index.js":
/*!*************************************************!*\
  !*** ./src/gutenberg/editor/portfolio/index.js ***!
  \*************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _portfolio_items__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./portfolio-items */ "./src/gutenberg/editor/portfolio/portfolio-items.jsx");
/* harmony import */ var _portfolio_item__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./portfolio-item */ "./src/gutenberg/editor/portfolio/portfolio-item.jsx");



/***/ }),

/***/ "./src/gutenberg/editor/portfolio/index.scss":
/*!***************************************************!*\
  !*** ./src/gutenberg/editor/portfolio/index.scss ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./src/gutenberg/editor/portfolio/portfolio-item.jsx":
/*!***********************************************************!*\
  !*** ./src/gutenberg/editor/portfolio/portfolio-item.jsx ***!
  \***********************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");







var BLOCK_NAME = 'kd/portfolio-item';
var config = {
  title: 'Portfolio-item',
  icon: 'portfolio',
  category: 'layout',
  parent: ['kd/portfolio-items'],
  keywords: ['portfolio-item'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    },
    imageUrl: {
      type: 'string',
      default: ''
    },
    imageId: {
      type: 'number'
    },
    link: {
      type: 'object'
    },
    buttonText: {
      type: 'string',
      default: 'Go to the website'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_4__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var imageUrl = attributes.imageUrl,
      imageId = attributes.imageId,
      link = attributes.link,
      buttonText = attributes.buttonText;
    var onSelectImage = function onSelectImage(media) {
      setAttributes({
        imageUrl: media.url,
        imageId: media.id
      });
    };
    var divStyle = {
      padding: '15px',
      border: '1px solid #0081c9',
      margin: '10px 0'
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      style: divStyle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["BlockControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["Toolbar"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_utils__WEBPACK_IMPORTED_MODULE_4__["URLPicker"], {
      value: link,
      onChange: function onChange(newLink) {
        setAttributes({
          link: newLink
        });
      },
      onClear: function onClear() {
        return setAttributes({
          link: undefined
        });
      }
    }))), imageUrl && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
      src: imageUrl,
      alt: 'Change image'
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["MediaUploadCheck"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["MediaUpload"], {
      onSelect: onSelectImage,
      allowedTypes: ['image'],
      value: imageId,
      render: function render(_ref) {
        var open = _ref.open;
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["Button"], {
          isPrimary: true,
          onClick: open
        }, imageUrl ? 'Change image' : 'Upload Image');
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"], {
      tagName: "p",
      value: buttonText,
      onChange: function onChange(value) {
        return setAttributes({
          buttonText: value
        });
      },
      placeholder: 'Add button text...'
    }));
  },
  save: function save(props) {
    var attributes = props.attributes;
    var imageUrl = attributes.imageUrl,
      link = attributes.link,
      buttonText = attributes.buttonText;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "portfolio-block-item"
    }, imageUrl && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
      src: imageUrl,
      alt: "portfolio"
    }), link && link.url && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("a", {
      href: link.url,
      className: "portfolio-link",
      rel: "noreferrer",
      target: "_blank"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"].Content, {
      tagName: "p",
      value: buttonText
    })));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/portfolio/portfolio-items.jsx":
/*!************************************************************!*\
  !*** ./src/gutenberg/editor/portfolio/portfolio-items.jsx ***!
  \************************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./index.scss */ "./src/gutenberg/editor/portfolio/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _portfolio_item__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./portfolio-item */ "./src/gutenberg/editor/portfolio/portfolio-item.jsx");






var BLOCK_NAME = 'kd/portfolio-items';
var config = {
  title: 'Portfolio',
  icon: 'portfolio',
  category: 'sections',
  keywords: ['portfolio'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      allowedBlocks: [_portfolio_item__WEBPACK_IMPORTED_MODULE_5__["BLOCK_NAME"]]
      // orientation='horizontal'
      ,
      template: [[_portfolio_item__WEBPACK_IMPORTED_MODULE_5__["BLOCK_NAME"], {}]]
    });
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'portfolio-block'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/running-line/index.jsx":
/*!*****************************************************!*\
  !*** ./src/gutenberg/editor/running-line/index.jsx ***!
  \*****************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./index.scss */ "./src/gutenberg/editor/running-line/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_4__);





var BLOCK_NAME = 'kd/running-line';
var config = {
  title: 'Running Line',
  icon: 'slides',
  category: 'layout',
  keywords: ['running', 'line'],
  supports: {
    customClassName: false,
    className: false,
    align: false,
    html: false,
    anchor: false,
    reusable: true
  },
  attributes: {
    instanceId: {
      type: 'string'
    },
    blockTitle: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var blockTitle = attributes.blockTitle;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"], {
      tagName: "h2",
      key: "blockTitle",
      value: blockTitle,
      placeholder: "Block Title",
      onChange: function onChange(value) {
        return setAttributes({
          blockTitle: value
        });
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      template: ['core/button'],
      allowedBlocks: ['core/button', 'core/image']
    }));
  },
  save: function save(props) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "running-line"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", null, props.attributes.blockTitle), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "running-line_wrapper"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null)));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/running-line/index.scss":
/*!******************************************************!*\
  !*** ./src/gutenberg/editor/running-line/index.scss ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./src/gutenberg/editor/section-default/index.jsx":
/*!********************************************************!*\
  !*** ./src/gutenberg/editor/section-default/index.jsx ***!
  \********************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");





var BLOCK_NAME = 'kd/section-default';
var DEFAULT_TEMPLATE = [['core/heading', {
  placeholder: 'Title...'
}]];
var config = {
  title: 'Hero Section',
  icon: 'embed-photo',
  category: 'sections',
  keywords: ['default', 'section'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    },
    backgroundUrl: {
      type: 'string'
    },
    backgroundId: {
      type: 'number'
    },
    isTextLeft: {
      type: 'boolean',
      default: false
    },
    className: {
      type: 'string',
      default: ''
    },
    hideScrollButton: {
      type: 'boolean',
      default: false
    },
    // New attribute
    hideLabel: {
      type: 'boolean',
      default: false
    } // New attribute
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_4__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var backgroundUrl = attributes.backgroundUrl,
      backgroundId = attributes.backgroundId,
      isTextLeft = attributes.isTextLeft,
      className = attributes.className,
      hideScrollButton = attributes.hideScrollButton,
      hideLabel = attributes.hideLabel;
    var updateClassName = function updateClassName(isTextLeft) {
      var updatedClassNames = className.replace('text-left', '').trim();
      if (isTextLeft) {
        updatedClassNames += ' text-left';
      }
      setAttributes({
        className: updatedClassNames.trim()
      });
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__["InspectorControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["PanelBody"], {
      title: "Settings"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__["MediaUploadCheck"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__["MediaUpload"], {
      onSelect: function onSelect(media) {
        setAttributes({
          backgroundUrl: media.url,
          backgroundId: media.id
        });
      },
      allowedTypes: ['image'],
      value: backgroundId,
      render: function render(_ref) {
        var open = _ref.open;
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", null, backgroundUrl ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["Button"], {
          isSecondary: true,
          onClick: function onClick() {
            setAttributes({
              backgroundUrl: '',
              backgroundId: null
            });
          }
        }, "Delete background") : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["Button"], {
          isPrimary: true,
          onClick: open
        }, "Upload Image"));
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("br", null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["ToggleControl"], {
      label: "Text align left",
      checked: isTextLeft,
      onChange: function onChange(value) {
        setAttributes({
          isTextLeft: value
        });
        updateClassName(value);
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["ToggleControl"], {
      label: "Hide Scroll Button",
      checked: hideScrollButton,
      onChange: function onChange(value) {
        return setAttributes({
          hideScrollButton: value
        });
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["ToggleControl"], {
      label: "Hide Label",
      checked: hideLabel,
      onChange: function onChange(value) {
        return setAttributes({
          hideLabel: value
        });
      }
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      style: {
        backgroundImage: backgroundUrl ? "url(".concat(backgroundUrl, ")") : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '300px'
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__["InnerBlocks"], {
      template: DEFAULT_TEMPLATE
    })));
  },
  save: function save(props) {
    var attributes = props.attributes;
    var backgroundUrl = attributes.backgroundUrl,
      className = attributes.className,
      hideScrollButton = attributes.hideScrollButton,
      hideLabel = attributes.hideLabel;
    var imageBasePath = '/wp-content/themes/klikdigital-theme/src/images';
    // Compute additional class based on "Hide Label"
    var blockClassName = "section-hero ".concat(className, " ").concat(hideLabel ? 'is-style-without-label' : '').trim();
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("section", {
      className: blockClassName,
      style: {
        backgroundImage: backgroundUrl ? "url(".concat(backgroundUrl, ")") : 'none',
        backgroundSize: 'contain',
        backgroundPosition: 'center'
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "container"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__["InnerBlocks"].Content, null), !hideScrollButton && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      id: "scrollWrapper"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("a", {
      href: "#",
      id: "scrollDown"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      id: "scrollDownWrapper"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
      src: "".concat(imageBasePath, "/svg/scroll-down-wrapper.svg"),
      alt: "scroll-down"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", null, "scroll"))))));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/services-block/index.js":
/*!******************************************************!*\
  !*** ./src/gutenberg/editor/services-block/index.js ***!
  \******************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _services_block_wrapper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./services-block-wrapper */ "./src/gutenberg/editor/services-block/services-block-wrapper.jsx");
/* harmony import */ var _item__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./item */ "./src/gutenberg/editor/services-block/item.jsx");



/***/ }),

/***/ "./src/gutenberg/editor/services-block/index.scss":
/*!********************************************************!*\
  !*** ./src/gutenberg/editor/services-block/index.scss ***!
  \********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./src/gutenberg/editor/services-block/item.jsx":
/*!******************************************************!*\
  !*** ./src/gutenberg/editor/services-block/item.jsx ***!
  \******************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");





var BLOCK_NAME = 'kd/service-item';
var config = {
  title: 'Service Item',
  icon: 'book-alt',
  category: 'layout',
  parent: ['kd/services-items'],
  keywords: ['service'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    },
    blockTitle: {
      type: 'string'
    },
    link: {
      type: 'object'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_4__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var blockTitle = attributes.blockTitle,
      link = attributes.link;
    var divStyle = {
      padding: '15px',
      borderRadius: '15px',
      border: '1px solid #000'
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      style: divStyle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["BlockControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["Toolbar"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_utils__WEBPACK_IMPORTED_MODULE_4__["URLPicker"], {
      value: link,
      onChange: function onChange(newLink) {
        console.log(newLink);
        setAttributes({
          link: newLink
        });
      },
      onClear: function onClear() {
        return setAttributes({
          link: undefined
        });
      }
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"], {
      tagName: "p",
      key: "blockTitle",
      value: blockTitle,
      placeholder: "Block Title",
      onChange: function onChange(value) {
        return setAttributes({
          blockTitle: value
        });
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("hr", null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", null, "Hidden content: "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      template: ['core/paragraph'],
      allowedBlocks: ['core/paragraph', 'core/button', 'core/list']
    })));
  },
  save: function save(props) {
    var _props$attributes = props.attributes,
      blockTitle = _props$attributes.blockTitle,
      link = _props$attributes.link;
    console.log(link);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'services-block-item'
    }, link && link.url ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("a", {
      href: link.url,
      target: link.target
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "front"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", {
      className: "title",
      dangerouslySetInnerHTML: {
        __html: blockTitle
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "back"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", {
      className: "title",
      dangerouslySetInnerHTML: {
        __html: blockTitle
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "front"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", {
      className: "title",
      dangerouslySetInnerHTML: {
        __html: blockTitle
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "back"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", {
      className: "title",
      dangerouslySetInnerHTML: {
        __html: blockTitle
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null))));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/services-block/services-block-wrapper.jsx":
/*!************************************************************************!*\
  !*** ./src/gutenberg/editor/services-block/services-block-wrapper.jsx ***!
  \************************************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./index.scss */ "./src/gutenberg/editor/services-block/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _item__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./item */ "./src/gutenberg/editor/services-block/item.jsx");







var BLOCK_NAME = 'kd/services-items';
var config = {
  title: 'Services Items',
  icon: 'block-default',
  category: 'layout',
  keywords: ['review'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    },
    isFourColumn: {
      type: 'boolean',
      default: false
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_4__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var isFourColumn = attributes.isFourColumn;
    var toggleFourColumns = function toggleFourColumns() {
      setAttributes({
        isFourColumn: !isFourColumn
      });
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InspectorControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["PanelBody"], {
      title: "Additional Settings",
      initialOpen: true
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["ToggleControl"], {
      label: "4 Columns Block",
      checked: isFourColumn,
      onChange: toggleFourColumns,
      help: isFourColumn ? 'Uses a 4-column layout.' : 'Switch to a 4-column layout.'
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      allowedBlocks: [_item__WEBPACK_IMPORTED_MODULE_6__["BLOCK_NAME"]],
      template: [[_item__WEBPACK_IMPORTED_MODULE_6__["BLOCK_NAME"], {}]]
    }));
  },
  save: function save(props) {
    var blockClass = props.attributes.isFourColumn ? 'services-block services-block-four-columns' : 'services-block';
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: blockClass
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "services-block-wrapper"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null)));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/sidebar/index.jsx":
/*!************************************************!*\
  !*** ./src/gutenberg/editor/sidebar/index.jsx ***!
  \************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_plugins__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/plugins */ "@wordpress/plugins");
/* harmony import */ var _wordpress_plugins__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_plugins__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_edit_post__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/edit-post */ "@wordpress/edit-post");
/* harmony import */ var _wordpress_edit_post__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_edit_post__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_6__);








// Define the meta box component with both desktop and mobile background images
var CustomBackgroundImageMeta = function CustomBackgroundImageMeta(_ref) {
  var postType = _ref.postType,
    desktopBackgroundImage = _ref.desktopBackgroundImage,
    mobileBackgroundImage = _ref.mobileBackgroundImage,
    setDesktopBackground = _ref.setDesktopBackground,
    setMobileBackground = _ref.setMobileBackground;
  // List of post types where the control should be shown
  var allowedPostTypes = ['page', 'proposals', 'our-services'];
  // Only render the panel if the current post type is in the allowed list
  if (!allowedPostTypes.includes(postType)) {
    return null;
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_edit_post__WEBPACK_IMPORTED_MODULE_2__["PluginDocumentSettingPanel"], {
    name: "custom-background-image",
    title: "Background Images",
    className: "custom-background-image"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
    className: "custom-background-image-control"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("h4", null, "Desktop Background Image"), desktopBackgroundImage ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
    src: desktopBackgroundImage,
    alt: "Desktop Background",
    style: {
      maxWidth: '100%',
      height: '300px'
    }
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_4__["Button"], {
    onClick: function onClick() {
      return setDesktopBackground('');
    },
    isDestructive: true,
    isSecondary: true,
    style: {
      marginTop: '10px'
    }
  }, "Remove Desktop Background Image")) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", null, "No desktop image currently set."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__["MediaUploadCheck"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__["MediaUpload"], {
    onSelect: function onSelect(media) {
      return setDesktopBackground(media.url);
    },
    allowedTypes: ['image'],
    value: desktopBackgroundImage,
    render: function render(_ref2) {
      var open = _ref2.open;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_4__["Button"], {
        onClick: open,
        isPrimary: true,
        style: {
          marginTop: '10px'
        }
      }, desktopBackgroundImage ? 'Replace Desktop Background Image' : 'Set Desktop Background Image');
    }
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("hr", null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
    className: "custom-background-image-control"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("h4", null, "Mobile Background Image"), mobileBackgroundImage ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
    src: mobileBackgroundImage,
    alt: "Mobile Background",
    style: {
      maxWidth: '100%',
      height: '300px'
    }
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_4__["Button"], {
    onClick: function onClick() {
      return setMobileBackground('');
    },
    isDestructive: true,
    isSecondary: true,
    style: {
      marginTop: '10px'
    }
  }, "Remove Mobile Background Image")) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", null, "No mobile image currently set."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__["MediaUploadCheck"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__["MediaUpload"], {
    onSelect: function onSelect(media) {
      return setMobileBackground(media.url);
    },
    allowedTypes: ['image'],
    value: mobileBackgroundImage,
    render: function render(_ref3) {
      var open = _ref3.open;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_4__["Button"], {
        onClick: open,
        isPrimary: true,
        style: {
          marginTop: '10px'
        }
      }, mobileBackgroundImage ? 'Replace Mobile Background Image' : 'Set Mobile Background Image');
    }
  }))));
};

// Connect the component to the WordPress data layer
var mapStateToProps = function mapStateToProps(select) {
  var meta = select('core/editor').getEditedPostAttribute('meta');
  var postType = select('core/editor').getCurrentPostType();
  return {
    postType: postType,
    desktopBackgroundImage: meta ? meta['_custom_bg_image'] : '',
    mobileBackgroundImage: meta ? meta['_custom_mobile_bg_image'] : ''
  };
};
var mapDispatchToProps = function mapDispatchToProps(dispatch) {
  return {
    setDesktopBackground: function setDesktopBackground(image) {
      dispatch('core/editor').editPost({
        meta: {
          _custom_bg_image: image
        }
      });
    },
    setMobileBackground: function setMobileBackground(image) {
      dispatch('core/editor').editPost({
        meta: {
          _custom_mobile_bg_image: image
        }
      });
    }
  };
};

// Compose the component with data layer bindings
var EnhancedCustomBackgroundImageMeta = Object(_wordpress_compose__WEBPACK_IMPORTED_MODULE_6__["compose"])(Object(_wordpress_data__WEBPACK_IMPORTED_MODULE_5__["withSelect"])(mapStateToProps), Object(_wordpress_data__WEBPACK_IMPORTED_MODULE_5__["withDispatch"])(mapDispatchToProps))(CustomBackgroundImageMeta);

// Register the plugin in the Gutenberg editor
Object(_wordpress_plugins__WEBPACK_IMPORTED_MODULE_1__["registerPlugin"])('custom-background-image-meta', {
  render: EnhancedCustomBackgroundImageMeta
});

/***/ }),

/***/ "./src/gutenberg/editor/swiper-slider/index.jsx":
/*!******************************************************!*\
  !*** ./src/gutenberg/editor/swiper-slider/index.jsx ***!
  \******************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");




var BLOCK_NAME = 'kd/swiper-slider';
var config = {
  title: 'Swiper Slider',
  icon: 'images-alt2',
  category: 'sections',
  keywords: ['swiper', 'slider', 'carousel'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    var TEMPLATE = [['core/group', {
      className: 'swiper-slide'
    }]];
    var containerStyle = {
      padding: '15px',
      border: '1px dashed #007cba',
      margin: '10px 0',
      background: '#f9f9f9'
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      style: containerStyle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("strong", null, "Swiper Slider"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      allowedBlocks: ['core/group'],
      template: TEMPLATE,
      orientation: "horizontal"
    }));
  },
  save: function save() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "swiper"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "swiper-controls"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "swiper-buttons"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "swiper-button-prev"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "swiper-button-next"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "swiper-counter"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", {
      className: "swiper-current"
    }, "1"), "/", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", {
      className: "swiper-total"
    }, "3"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "swiper-wrapper"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null)));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/text-formats.jsx":
/*!***********************************************!*\
  !*** ./src/gutenberg/editor/text-formats.jsx ***!
  \***********************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/rich-text */ "@wordpress/rich-text");
/* harmony import */ var _wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__);




var MyCustomRobotoFormat = function MyCustomRobotoFormat(_ref) {
  var isActive = _ref.isActive,
    value = _ref.value,
    onChange = _ref.onChange;
  var onToggle = function onToggle() {
    onChange(Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["toggleFormat"])(value, {
      type: "theme/roboto-font"
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichTextToolbarButton"], {
    icon: "editor-textcolor",
    title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Roboto Font", "kd-text"),
    onClick: onToggle,
    isActive: isActive
  });
};
var MyCustomAnimation = function MyCustomAnimation(_ref2) {
  var isActive = _ref2.isActive,
    value = _ref2.value,
    onChange = _ref2.onChange;
  var onToggle = function onToggle() {
    onChange(Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["toggleFormat"])(value, {
      type: "theme/animation",
      attributes: {
        class: "anim-card _anim-items"
      }
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichTextToolbarButton"], {
    icon: "editor-textcolor",
    title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Animation", "kd-text"),
    onClick: onToggle,
    isActive: isActive
  });
};
var MyCustomInlineButton = function MyCustomInlineButton(_ref3) {
  var isActive = _ref3.isActive,
    value = _ref3.value,
    onChange = _ref3.onChange;
  var onToggle = function onToggle() {
    onChange(Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["toggleFormat"])(value, {
      type: "theme/kd-inline-button"
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichTextToolbarButton"], {
    icon: "editor-textcolor" // You can choose an appropriate dashicon or use an SVG.
    ,
    title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Inline Button", "kd-text") // Use your theme's text domain.
    ,
    onClick: onToggle,
    isActive: isActive
  });
};
var MyCustomTag = function MyCustomTag(_ref4) {
  var isActive = _ref4.isActive,
    value = _ref4.value,
    onChange = _ref4.onChange;
  var onToggle = function onToggle() {
    onChange(Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["toggleFormat"])(value, {
      type: "theme/kd-inline-tag"
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichTextToolbarButton"], {
    icon: "editor-textcolor" // You can choose an appropriate dashicon or use an SVG.
    ,
    title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Inline tag", "kd-text") // Use your theme's text domain.
    ,
    onClick: onToggle,
    isActive: isActive
  });
};
var MyCustomStickyRightText = function MyCustomStickyRightText(_ref5) {
  var isActive = _ref5.isActive,
    value = _ref5.value,
    onChange = _ref5.onChange;
  var onToggle = function onToggle() {
    onChange(Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["toggleFormat"])(value, {
      type: "theme/kd-text-right-sticky"
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichTextToolbarButton"], {
    icon: "editor-textcolor" // You can choose an appropriate dashicon or use an SVG.
    ,
    title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Sticky Right Text", "kd-text") // Use your theme's text domain.
    ,
    onClick: onToggle,
    isActive: isActive
  });
};
var MyCustomPhoneText = function MyCustomPhoneText(_ref6) {
  var isActive = _ref6.isActive,
    value = _ref6.value,
    onChange = _ref6.onChange;
  var onToggle = function onToggle() {
    onChange(Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["toggleFormat"])(value, {
      type: "theme/kd-text-phone"
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichTextToolbarButton"], {
    icon: "dashicons-phone" // You can choose an appropriate dashicon or use an SVG.
    ,
    title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Phone", "kd-text") // Use your theme's text domain.
    ,
    onClick: onToggle,
    isActive: isActive
  });
};
var MyCustomEmailText = function MyCustomEmailText(_ref7) {
  var isActive = _ref7.isActive,
    value = _ref7.value,
    onChange = _ref7.onChange;
  var onToggle = function onToggle() {
    onChange(Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["toggleFormat"])(value, {
      type: "theme/kd-email-phone"
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichTextToolbarButton"], {
    icon: "dashicons-phone" // You can choose an appropriate dashicon or use an SVG.
    ,
    title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Email", "kd-text") // Use your theme's text domain.
    ,
    onClick: onToggle,
    isActive: isActive
  });
};
var MyCustomBorder = function MyCustomBorder(_ref8) {
  var isActive = _ref8.isActive,
    value = _ref8.value,
    onChange = _ref8.onChange;
  var onToggle = function onToggle() {
    onChange(Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["toggleFormat"])(value, {
      type: "theme/border-yellow"
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichTextToolbarButton"], {
    icon: "editor-textcolor" // You can choose an appropriate dashicon or use an SVG.
    ,
    title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Border Yellow", "kd-text") // Use your theme's text domain.
    ,
    onClick: onToggle,
    isActive: isActive
  });
};
var MyCustomYellowText = function MyCustomYellowText(_ref9) {
  var isActive = _ref9.isActive,
    value = _ref9.value,
    onChange = _ref9.onChange;
  var onToggle = function onToggle() {
    onChange(Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["toggleFormat"])(value, {
      type: "theme/text-yellow"
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichTextToolbarButton"], {
    icon: "editor-textcolor" // You can choose an appropriate dashicon or use an SVG.
    ,
    title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Yellow Text", "kd-text") // Use your theme's text domain.
    ,
    onClick: onToggle,
    isActive: isActive
  });
};
Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["registerFormatType"])("theme/kd-inline-tag", {
  title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Inline tag", "kd-text"),
  // Use your theme's text domain.
  tagName: "span",
  className: "inline-tag",
  edit: MyCustomTag
});
Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["registerFormatType"])("theme/roboto-font", {
  title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Roboto Font", "kd-text"),
  // Use your theme's text domain.
  tagName: "span",
  className: "custom-roboto-font",
  edit: MyCustomRobotoFormat
});
Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["registerFormatType"])("theme/animation", {
  title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Animation", "kd-text"),
  // Use your theme's text domain.
  tagName: "span",
  className: "anim-card",
  edit: MyCustomAnimation
});
Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["registerFormatType"])("theme/kd-inline-button", {
  title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Inline Button", "kd-text"),
  // Use your theme's text domain.
  tagName: "span",
  className: "inline-table-button",
  edit: MyCustomInlineButton
});
Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["registerFormatType"])("theme/kd-text-right-sticky", {
  title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Text sticky to right", "kd-text"),
  // Use your theme's text domain.
  tagName: "span",
  className: "text-sticky-right",
  edit: MyCustomStickyRightText
});
Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["registerFormatType"])("theme/kd-text-phone", {
  title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Phone", "kd-text"),
  // Use your theme's text domain.
  tagName: "span",
  className: "phone-link",
  edit: MyCustomPhoneText
});
Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["registerFormatType"])("theme/kd-email-phone", {
  title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Phone", "kd-text"),
  // Use your theme's text domain.
  tagName: "span",
  className: "email-link",
  edit: MyCustomEmailText
});
Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["registerFormatType"])("theme/border-yellow", {
  title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Border Yellow", "kd-text"),
  // Use your theme's text domain.
  tagName: "span",
  className: "border-yellow",
  edit: MyCustomBorder
});
Object(_wordpress_rich_text__WEBPACK_IMPORTED_MODULE_1__["registerFormatType"])("theme/text-yellow", {
  title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__["__"])("Yellow Text", "kd-text"),
  // Use your theme's text domain.
  tagName: "span",
  className: "text-yellow",
  edit: MyCustomYellowText
});

/***/ }),

/***/ "./src/gutenberg/editor/video-popup/index.js":
/*!***************************************************!*\
  !*** ./src/gutenberg/editor/video-popup/index.js ***!
  \***************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _video_popup__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./video-popup */ "./src/gutenberg/editor/video-popup/video-popup.jsx");


/***/ }),

/***/ "./src/gutenberg/editor/video-popup/video-popup.jsx":
/*!**********************************************************!*\
  !*** ./src/gutenberg/editor/video-popup/video-popup.jsx ***!
  \**********************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__);





Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])('kd/video-popup', {
  title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__["__"])('Video Popup', 'your-theme'),
  icon: 'video-alt3',
  // or any other dashicon
  category: 'media',
  attributes: {
    imageUrl: {
      type: 'string',
      default: ''
    },
    imageId: {
      type: 'number'
    },
    videoUrl: {
      type: 'string',
      default: ''
    },
    videoCaption: {
      type: 'string',
      source: 'html',
      selector: 'figcaption',
      default: ''
    }
  },
  edit: function edit(_ref) {
    var attributes = _ref.attributes,
      setAttributes = _ref.setAttributes;
    var imageUrl = attributes.imageUrl,
      imageId = attributes.imageId,
      videoUrl = attributes.videoUrl,
      videoCaption = attributes.videoCaption;
    var onSelectImage = function onSelectImage(media) {
      setAttributes({
        imageUrl: media.url,
        imageId: media.id
      });
    };
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InspectorControls"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["PanelBody"], {
      title: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__["__"])('Video Settings', 'your-theme')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["PanelRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__["__"])('Video URL', 'your-theme'),
      value: videoUrl,
      onChange: function onChange(value) {
        return setAttributes({
          videoUrl: value
        });
      },
      placeholder: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__["__"])('Enter video URL here...', 'your-theme')
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["PanelRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["TextControl"], {
      label: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__["__"])('Video Caption', 'your-theme'),
      value: videoCaption,
      onChange: function onChange(value) {
        return setAttributes({
          videoCaption: value
        });
      },
      placeholder: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__["__"])('Enter video caption here...', 'your-theme')
    })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "video-popup-editor"
    }, imageUrl && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
      src: imageUrl,
      alt: Object(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__["__"])('Change image', 'your-theme')
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["MediaUploadCheck"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["MediaUpload"], {
      onSelect: onSelectImage,
      allowedTypes: ['image'],
      value: imageId,
      render: function render(_ref2) {
        var open = _ref2.open;
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_3__["Button"], {
          isPrimary: true,
          onClick: open
        }, imageUrl ? 'Change image' : 'Upload Image');
      }
    }))));
  },
  save: function save(_ref3) {
    var attributes = _ref3.attributes;
    var imageUrl = attributes.imageUrl,
      videoUrl = attributes.videoUrl,
      videoCaption = attributes.videoCaption;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("figure", {
      className: "popup-video"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("a", {
      href: videoUrl,
      "data-fancybox": "gallery"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
      src: imageUrl,
      alt: "Video Thumbnail"
    })), videoCaption && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("figcaption", null, videoCaption));
  }
});

/***/ }),

/***/ "./src/gutenberg/editor/why-choose-block/index.js":
/*!********************************************************!*\
  !*** ./src/gutenberg/editor/why-choose-block/index.js ***!
  \********************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wrapper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./wrapper */ "./src/gutenberg/editor/why-choose-block/wrapper.jsx");
/* harmony import */ var _item__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./item */ "./src/gutenberg/editor/why-choose-block/item.jsx");



/***/ }),

/***/ "./src/gutenberg/editor/why-choose-block/index.scss":
/*!**********************************************************!*\
  !*** ./src/gutenberg/editor/why-choose-block/index.scss ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./src/gutenberg/editor/why-choose-block/item.jsx":
/*!********************************************************!*\
  !*** ./src/gutenberg/editor/why-choose-block/item.jsx ***!
  \********************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");




var BLOCK_NAME = 'kd/why-choose-item';
var config = {
  title: 'Why Choose Block Item',
  icon: 'book-alt',
  category: 'layout',
  parent: ['kd/why-choose-items'],
  keywords: ['service'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    },
    title: {
      type: 'string'
    },
    description: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var title = attributes.title,
      description = attributes.description;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"], {
      tagName: "h3",
      key: "title",
      value: title,
      placeholder: "Title",
      onChange: function onChange(value) {
        return setAttributes({
          title: value
        });
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"], {
      tagName: "p",
      key: "description",
      value: description,
      placeholder: "Description",
      onChange: function onChange(value) {
        return setAttributes({
          description: value
        });
      }
    }));
  },
  save: function save(props) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: 'why-choose-item'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", {
      className: "title",
      dangerouslySetInnerHTML: {
        __html: props.attributes.title
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", {
      className: "description",
      dangerouslySetInnerHTML: {
        __html: props.attributes.description
      }
    }));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/editor/why-choose-block/wrapper.jsx":
/*!***********************************************************!*\
  !*** ./src/gutenberg/editor/why-choose-block/wrapper.jsx ***!
  \***********************************************************/
/*! exports provided: BLOCK_NAME */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BLOCK_NAME", function() { return BLOCK_NAME; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils */ "./src/gutenberg/utils.js");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./index.scss */ "./src/gutenberg/editor/why-choose-block/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _item__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./item */ "./src/gutenberg/editor/why-choose-block/item.jsx");






var BLOCK_NAME = 'kd/why-choose-items';
var config = {
  title: 'Why Choose Block',
  icon: 'block-default',
  category: 'layout',
  keywords: ['review'],
  supports: {},
  attributes: {
    instanceId: {
      type: 'string'
    },
    blockTitle: {
      type: 'string'
    }
  },
  edit: function edit(props) {
    Object(_utils__WEBPACK_IMPORTED_MODULE_3__["populateAttributes"])({}, props);
    var setAttributes = props.setAttributes,
      attributes = props.attributes;
    var blockTitle = attributes.blockTitle;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["RichText"], {
      tagName: "h2",
      key: "blockTitle",
      value: blockTitle,
      placeholder: "Block Title",
      onChange: function onChange(value) {
        return setAttributes({
          blockTitle: value
        });
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"], {
      allowedBlocks: [_item__WEBPACK_IMPORTED_MODULE_5__["BLOCK_NAME"]],
      template: [[_item__WEBPACK_IMPORTED_MODULE_5__["BLOCK_NAME"], {}]]
    }));
  },
  save: function save(props) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("section", {
      className: 'why-choose-block'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("h2", {
      dangerouslySetInnerHTML: {
        __html: props.attributes.blockTitle
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", {
      className: "why-choose-block flex flex-align-center"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__["InnerBlocks"].Content, null)));
  }
};
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__["registerBlockType"])(BLOCK_NAME, config);

/***/ }),

/***/ "./src/gutenberg/utils.js":
/*!********************************!*\
  !*** ./src/gutenberg/utils.js ***!
  \********************************/
/*! exports provided: populateAttributes, URLPicker, MediaPicker */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "populateAttributes", function() { return populateAttributes; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "URLPicker", function() { return URLPicker; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MediaPicker", function() { return MediaPicker; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__);
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }






var populateAttributes = function populateAttributes(defaults, props) {
  for (var attr in defaults) if (!(attr in props.attributes)) {
    props.attributes[attr] = defaults[attr];
    props.attributes.instanceId = props.clientId;
  }
};
var cutMedia = function cutMedia(media) {
  return {
    id: media.id,
    url: media.url,
    type: media.type,
    mime: media.mime,
    alt: media.alt,
    title: media.title
  };
};
var URLPicker = function URLPicker(_ref) {
  var value = _ref.value,
    settings = _ref.settings,
    _ref$onClear = _ref.onClear,
    onClear = _ref$onClear === void 0 ? function () {} : _ref$onClear,
    _ref$onChange = _ref.onChange,
    _onChange = _ref$onChange === void 0 ? function () {} : _ref$onChange;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    isVisible = _useState2[0],
    setIsVisible = _useState2[1];
  var toggleVisible = function toggleVisible() {
    setIsVisible(!isVisible);
  };
  settings = settings || [{
    id: 'opensInNewTab',
    title: 'Open in new tab'
  }, {
    id: 'noReferer',
    title: 'Set as noreferrer'
  }, {
    id: 'noFollow',
    title: 'Set as nofollow'
  }];
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["Button"], {
    onClick: toggleVisible,
    icon: 'admin-links',
    label: 'Add link'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["Button"], {
    icon: 'editor-unlink',
    label: 'Unlink',
    disabled: !value,
    onClick: function onClick() {
      onClear();
      toggleVisible();
    }
  }), isVisible && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["Popover"], {
    position: "top center"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__["__experimentalLinkControl"], {
    value: value,
    forceIsEditingLink: false,
    settings: settings,
    onChange: function onChange(obj) {
      obj.target = obj.opensInNewTab ? '_blank' : '_self';
      obj.rel = '';
      obj.rel += obj.noReferer ? ' noreferrer' : '';
      obj.rel += obj.noFollow ? ' nofollow' : '';
      _onChange(obj);
    }
  })));
};
var MediaPicker = function MediaPicker(_ref2) {
  var value = _ref2.value,
    allowedTypes = _ref2.allowedTypes,
    _ref2$onClear = _ref2.onClear,
    onClear = _ref2$onClear === void 0 ? function () {} : _ref2$onClear,
    _ref2$onChange = _ref2.onChange,
    onChange = _ref2$onChange === void 0 ? function () {} : _ref2$onChange;
  var _React$useState = react__WEBPACK_IMPORTED_MODULE_0__["useState"](value),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    currentValue = _React$useState2[0],
    setCurrectValue = _React$useState2[1];
  react__WEBPACK_IMPORTED_MODULE_0__["useEffect"](function () {
    onChange(currentValue);
  }, [currentValue]);
  var handleChange = function handleChange(media) {
    var newValue = cutMedia(media);
    setCurrectValue(newValue);
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__["MediaUploadCheck"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__["MediaUpload"], {
    onSelect: handleChange,
    allowedTypes: allowedTypes,
    render: function render(_ref3) {
      var open = _ref3.open;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, currentValue ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["Button"], {
        className: "editor-post-featured-image__preview",
        onClick: open
      }, currentValue.type === 'video' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("video", {
        loop: true,
        playsInline: true,
        muted: true,
        autoPlay: false,
        controls: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("source", {
        src: currentValue.url,
        type: currentValue.mime
      })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", {
        src: currentValue.url,
        style: {
          display: 'block'
        }
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["Button"], {
        onClick: function onClick() {
          return onClear();
        },
        isLink: true,
        isDestructive: true
      }, "Delete image")) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_wordpress_components__WEBPACK_IMPORTED_MODULE_2__["Button"], {
        className: "editor-post-featured-image__toggle",
        onClick: open
      }, "Select image"));
    }
  }));
};

// Register a custom style for the core/button block
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/button', {
  name: 'yellow-fill',
  label: 'Yellow Fill',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/button', {
  name: 'yellow-outline',
  label: 'Yellow-outline',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/button', {
  name: 'yellow-with-arrow',
  label: 'Yellow with arrow',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/button', {
  name: 'pulse',
  label: 'Yellow Pulse',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/button', {
  name: 'blink',
  label: 'Yellow Blink',
  isDefault: false
});

// Register a custom style for the core/list block
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/list', {
  name: 'advantages-list-type',
  label: 'Advantages List Type',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/list', {
  name: 'disadvantages-list-type',
  label: 'Disadvantages List Type',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/list', {
  name: 'advantages-list-type-yellow',
  label: 'Advantages List Type Yellow',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/list', {
  name: 'first-advantage-list-type',
  label: 'Only first advantages List Type',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/list', {
  name: 'expanded-list',
  label: 'Expanded-list',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/table', {
  name: 'advantage-table',
  label: 'Advantages Table',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/table', {
  name: 'pricing-table',
  label: 'Pricing Table 1',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/table', {
  name: 'pricing-table-2',
  label: 'Pricing Table type 2',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/table', {
  name: 'pricing-table-3',
  label: 'Pricing Table type 3',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/buttons', {
  name: 'services-buttons',
  label: 'Services Buttons',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/buttons', {
  name: 'social-media-buttons',
  label: 'Social media Buttons',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/columns', {
  name: 'contact-us-columns',
  label: 'Contact us columns',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/columns', {
  name: 'with-hidden-content-columns',
  label: 'With hidden content',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/columns', {
  name: 'without-borders',
  label: 'Without borders',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/group', {
  name: 'text-content-group',
  label: 'Text content',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('gutena/tabs', {
  name: 'desktop-visible',
  label: 'Visible on desktop',
  isDefault: false
});
Object(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__["registerBlockStyle"])('core/gallery', {
  name: 'scrollable-logo-gallery',
  label: 'Scrollable logo gallery',
  isDefault: false
});

/***/ }),

/***/ "@wordpress/block-editor":
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["blockEditor"]; }());

/***/ }),

/***/ "@wordpress/blocks":
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["blocks"]; }());

/***/ }),

/***/ "@wordpress/components":
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["components"]; }());

/***/ }),

/***/ "@wordpress/compose":
/*!*********************************!*\
  !*** external ["wp","compose"] ***!
  \*********************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["compose"]; }());

/***/ }),

/***/ "@wordpress/data":
/*!******************************!*\
  !*** external ["wp","data"] ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["data"]; }());

/***/ }),

/***/ "@wordpress/edit-post":
/*!**********************************!*\
  !*** external ["wp","editPost"] ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["editPost"]; }());

/***/ }),

/***/ "@wordpress/element":
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["element"]; }());

/***/ }),

/***/ "@wordpress/hooks":
/*!*******************************!*\
  !*** external ["wp","hooks"] ***!
  \*******************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["hooks"]; }());

/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["i18n"]; }());

/***/ }),

/***/ "@wordpress/plugins":
/*!*********************************!*\
  !*** external ["wp","plugins"] ***!
  \*********************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["plugins"]; }());

/***/ }),

/***/ "@wordpress/rich-text":
/*!**********************************!*\
  !*** external ["wp","richText"] ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["wp"]["richText"]; }());

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "React" ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports) {

(function() { module.exports = window["React"]; }());

/***/ })

/******/ });