import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {BlockControls, MediaUpload, MediaUploadCheck} from '@wordpress/block-editor';
import {Button, Toolbar} from '@wordpress/components';
import {populateAttributes} from '../../utils';
import {URLPicker} from '../../utils';
import {RichText} from '@wordpress/block-editor';

export const BLOCK_NAME = 'kd/portfolio-item';

const config = {
	title: 'Portfolio-item',
	icon: 'portfolio',
	category: 'layout',
	parent: ['kd/portfolio-items'],
	keywords: ['portfolio-item'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'},
		imageUrl: {
			type: 'string',
			default: '',
		},
		imageId: {
			type: 'number',
		},
		link: {type: 'object'},
		buttonText: {
			type: 'string',
			default: 'Go to the website',
		},
	},
	edit(props) {
		populateAttributes({}, props);
		const {setAttributes, attributes} = props;
		const {imageUrl, imageId, link, buttonText} = attributes;

		const onSelectImage = media => {
			setAttributes({
				imageUrl: media.url,
				imageId: media.id,
			});
		};

		const divStyle = {
			padding: '15px',
			border: '1px solid #0081c9',
			margin: '10px 0',
		};

		return (
			<div style={divStyle}>
				<BlockControls>
					<Toolbar>
						<URLPicker
							value={link}
							onChange={newLink => {
								setAttributes({link: newLink});
							}}
							onClear={() => setAttributes({link: undefined})}
						/>
					</Toolbar>
				</BlockControls>
				{imageUrl && <img src={imageUrl} alt={'Change image'} />}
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
				<RichText
					tagName='p'
					value={buttonText}
					onChange={value => setAttributes({buttonText: value})}
					placeholder={'Add button text...'}
				/>
			</div>
		);
	},
	save(props) {
		const {attributes} = props;
		const {imageUrl, link, buttonText} = attributes;

		return (
			<div className='portfolio-block-item'>
				{imageUrl && <img src={imageUrl} alt='portfolio' />}
				{link && link.url && (
					<a href={link.url} className='portfolio-link' rel="noreferrer" target='_blank'>
						<RichText.Content tagName='p' value={buttonText} />
					</a>
				)}
			</div>
		);
	},
};

registerBlockType(BLOCK_NAME, config);
