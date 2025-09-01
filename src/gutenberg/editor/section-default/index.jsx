import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {Button, PanelBody, ToggleControl} from '@wordpress/components';
import {
	InnerBlocks,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'kd/section-default';

const DEFAULT_TEMPLATE = [
	[
		'core/heading',
		{
			placeholder: 'Title...',
		},
	],
];

const config = {
	title: 'Hero Section',
	icon: 'embed-photo',
	category: 'sections',
	keywords: ['default', 'section'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'},
		backgroundUrl: {type: 'string'},
		backgroundId: {type: 'number'},
		isTextLeft: {type: 'boolean', default: false},
		className: {type: 'string', default: ''},
		hideScrollButton: {type: 'boolean', default: false},   // New attribute
		hideLabel: {type: 'boolean', default: false},         // New attribute
	},
	edit(props) {
		populateAttributes({}, props);
		const {setAttributes, attributes} = props;
		const {backgroundUrl, backgroundId, isTextLeft, className, hideScrollButton, hideLabel} = attributes;
		const updateClassName = (isTextLeft) => {
			let updatedClassNames = className.replace('text-left', '').trim();
			if (isTextLeft) {
				updatedClassNames += ' text-left';
			}
			setAttributes({className: updatedClassNames.trim()});
		};
		return (
			<div>
				<InspectorControls>
					<PanelBody title="Settings">
						<MediaUploadCheck>
							<MediaUpload
								onSelect={(media) => {
									setAttributes({
										backgroundUrl: media.url,
										backgroundId: media.id,
									});
								}}
								allowedTypes={['image']}
								value={backgroundId}
								render={({open}) => (
									<div>
										{backgroundUrl ? (
											<Button
												isSecondary
												onClick={() => {
													setAttributes({
														backgroundUrl: '',
														backgroundId: null,
													});
												}}
											>
												Delete background
											</Button>
										) : (
											<Button isPrimary onClick={open}>
												Upload Image
											</Button>
										)}
									</div>
								)}
							/>
						</MediaUploadCheck>
						<br />
						<ToggleControl
							label="Text align left"
							checked={isTextLeft}
							onChange={(value) => {
								setAttributes({isTextLeft: value});
								updateClassName(value);
							}}
						/>
						<ToggleControl
							label="Hide Scroll Button"
							checked={hideScrollButton}
							onChange={(value) => setAttributes({hideScrollButton: value})}
						/>
						<ToggleControl
							label="Hide Label"
							checked={hideLabel}
							onChange={(value) => setAttributes({hideLabel: value})}
						/>
					</PanelBody>
				</InspectorControls>
				<div
					style={{
						backgroundImage: backgroundUrl ? `url(${backgroundUrl})` : 'none',
						backgroundSize: 'cover',
						backgroundPosition: 'center',
						minHeight: '300px',
					}}
				>
					<InnerBlocks template={DEFAULT_TEMPLATE} />
				</div>
			</div>
		);
	},
	save(props) {
		const {attributes} = props;
		const {backgroundUrl, className, hideScrollButton, hideLabel} = attributes;
		const imageBasePath = '/wp-content/themes/klikdigital-theme/src/images';
		// Compute additional class based on "Hide Label"
		const blockClassName = `section-hero ${className} ${hideLabel ? 'is-style-without-label' : ''}`.trim();
		return (
			<section
				className={blockClassName}
				style={{
					backgroundImage: backgroundUrl ? `url(${backgroundUrl})` : 'none',
					backgroundSize: 'contain',
					backgroundPosition: 'center',
				}}
			>
				<div className="container">
					<InnerBlocks.Content />
					{!hideScrollButton && (
						<div id="scrollWrapper">
							<a href="#" id="scrollDown">
								<div id="scrollDownWrapper">
									<img src={`${imageBasePath}/svg/scroll-down-wrapper.svg`} alt="scroll-down" />
									<span>scroll</span>
								</div>
							</a>
						</div>
					)}
				</div>
			</section>
		);
	},
};

registerBlockType(BLOCK_NAME, config);
