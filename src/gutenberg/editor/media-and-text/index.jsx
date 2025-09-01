import * as React from 'react';
import {InspectorControls} from '@wordpress/block-editor';
import {PanelBody, ToggleControl} from '@wordpress/components';
import {addFilter} from '@wordpress/hooks';
import {createElement} from '@wordpress/element';

// BlockEdit filter
addFilter('editor.BlockEdit', 'kd/custom-media-text', (BlockEdit) => {
	const CustomButtonBlockEdit = (props) => {
		if (props.name === 'core/media-text') {
			return (
				<>
					<BlockEdit {...props} />
					<InspectorControls>
						<PanelBody title="Additional Settings" initialOpen={true}>
							<ToggleControl
								label="Is Media sticky?"
								checked={props.attributes.isMediaSticky}
								onChange={(value) => props.setAttributes({isMediaSticky: value})}
							/>
							<ToggleControl
								label="Hide Media on mobile?"
								checked={props.attributes.hideMediaOnMobile}
								onChange={(value) => props.setAttributes({hideMediaOnMobile: value})}
							/>
							<ToggleControl
								label="Pulsing video button?"
								checked={props.attributes.pulsingVideoButton}
								onChange={(value) => props.setAttributes({pulsingVideoButton: value})}
							/>
						</PanelBody>
					</InspectorControls>
				</>
			);
		}
		return createElement(BlockEdit, props);
	};
	CustomButtonBlockEdit.displayName = 'CustomButtonBlockEdit';
	return CustomButtonBlockEdit;
});

addFilter('blocks.registerBlockType', 'kd/custom-media-text', (settings) => {
	if (settings.name === 'core/media-text') {
		settings.attributes = {
			...settings.attributes,
			isMediaSticky: {
				type: 'boolean',
				default: false,
			},
			hideMediaOnMobile: {
				type: 'boolean',
				default: false,
			},
			pulsingVideoButton: {
				type: 'boolean',
				default: false,
			},
		};
	}
	return settings;
});

// Add data attributes to the block's save element
addFilter('blocks.getSaveElement', 'kd/custom-media-text-save', (element, blockType, attributes) => {
	if (blockType.name === 'core/media-text') {
		const {isMediaSticky, hideMediaOnMobile, pulsingVideoButton} = attributes;
		const extraProps = {
			'data-is-image-sticky': isMediaSticky ? 'true' : 'false',
			'data-hide-media-on-mobile': hideMediaOnMobile ? 'true' : 'false',
			'data-pulsing-video-button': pulsingVideoButton ? 'true' : 'false',
		};
		return createElement(element.type, {...element.props, ...extraProps}, element.props.children);
	}
	return element;
});
