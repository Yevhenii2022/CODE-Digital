import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InspectorControls, MediaUpload, MediaUploadCheck} from '@wordpress/block-editor';
import {Button, PanelBody, PanelRow, TextControl} from '@wordpress/components';
import {__} from '@wordpress/i18n';

registerBlockType('kd/video-popup', {
	title: __('Video Popup', 'your-theme'),
	icon: 'video-alt3', // or any other dashicon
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
	edit: ({attributes, setAttributes}) => {
		const {imageUrl, imageId, videoUrl, videoCaption} = attributes;
		const onSelectImage = (media) => {
			setAttributes({
				imageUrl: media.url,
				imageId: media.id
			});
		};
		return (
			<>
				<InspectorControls>
					<PanelBody title={__('Video Settings', 'your-theme')}>
						<PanelRow>
							<TextControl
								label={__('Video URL', 'your-theme')}
								value={videoUrl}
								onChange={(value) => setAttributes({videoUrl: value})}
								placeholder={__('Enter video URL here...', 'your-theme')}
							/>
						</PanelRow>
						<PanelRow>
							<TextControl
								label={__('Video Caption', 'your-theme')}
								value={videoCaption}
								onChange={(value) => setAttributes({videoCaption: value})}
								placeholder={__('Enter video caption here...', 'your-theme')}
							/>
						</PanelRow>
					</PanelBody>
				</InspectorControls>
				<div className="video-popup-editor">
					{imageUrl && <img src={imageUrl} alt={__('Change image', 'your-theme')}/>}
					<MediaUploadCheck>
						<MediaUpload
							onSelect={onSelectImage}
							allowedTypes={['image']}
							value={imageId}
							render={({open}) => (
								<Button isPrimary onClick={open}>
									{imageUrl ? 'Change image' : 'Upload Image'}
								</Button>
							)}
						/>
					</MediaUploadCheck>
				</div>
			</>
		);
	},
	save: ({attributes}) => {
		const {imageUrl, videoUrl, videoCaption} = attributes;
		return (
			<figure className="popup-video">
				<a href={videoUrl} data-fancybox="gallery">
					<img src={imageUrl} alt="Video Thumbnail"/>
				</a>
				{videoCaption && <figcaption>{videoCaption}</figcaption>}
			</figure>
		);
	}
});
