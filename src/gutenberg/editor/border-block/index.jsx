import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, InspectorControls, useBlockProps} from '@wordpress/block-editor';
import {PanelBody, ColorPicker, RangeControl} from '@wordpress/components';

registerBlockType('kd/border-block', {
	title: 'Border Block',
	description: 'A custom block that allows adding a border with configurable color and radius.',
	category: 'layout',
	icon: 'admin-customizer', // Choose an appropriate dashicon
	supports: {
		color: {
			// This enables color settings in block supports
			background: false,
			textColor: false,
			gradients: false,
			linkColor: false,
		},
	},
	attributes: {
		borderColor: {
			type: 'string',
			default: '#000000', // Default border color
		},
		borderRadius: {
			type: 'number',
			default: 5, // Default border radius in pixels
		},
	},
	edit: ({attributes, setAttributes}) => {
		const {borderColor, borderRadius} = attributes;
		const blockProps = useBlockProps();
		return (
			<div {...blockProps} style={{
				borderColor: borderColor,
				borderWidth: '1px', borderStyle: 'solid', borderRadius: borderRadius + 'px'
			}}>
				<InspectorControls>
					<PanelBody title="Border Settings">
						<ColorPicker
							color={borderColor}
							onChangeComplete={(newColor) => setAttributes({borderColor: newColor.hex})}
							disableAlpha
						/>
						<RangeControl
							label="Border Radius"
							value={borderRadius}
							onChange={(newRadius) => setAttributes({borderRadius: newRadius})}
							min={0}
							max={50}
						/>
					</PanelBody>
				</InspectorControls>
				<InnerBlocks/>
			</div>
		);
	},
	save: ({attributes}) => {
		const {borderColor, borderRadius} = attributes;
		const blockProps = useBlockProps.save();
		return (
			<div {...blockProps} style={{
				borderColor: borderColor,
				borderWidth: '1px', borderStyle: 'solid', borderRadius: borderRadius + 'px'
			}}>
				<InnerBlocks.Content/>
			</div>
		);
	},
});
