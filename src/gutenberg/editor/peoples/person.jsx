import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {MediaUpload, MediaUploadCheck} from '@wordpress/block-editor';
import {Button, TextControl} from '@wordpress/components';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'kd/people-item';

const config = {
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
		reusable: true,
	},
	attributes: {
		instanceId: {type: 'string'},
		imageUrl: {
			type: 'string',
			default: '',
		},
		imageId: {
			type: 'number',
		},
		name: {type: 'string'},
		position: {type: 'string'},
	},
	edit(props) {
		populateAttributes({}, props);
		const {setAttributes, attributes} = props;
		const {imageUrl, imageId, name, position} = attributes;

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
				{imageUrl && <img src={imageUrl} alt={name ? name : 'person'} />}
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
				<br />
				<br />
				<TextControl label='Name' value={name} onChange={value => setAttributes({name: value})} />
				<TextControl
					label='Position'
					value={position}
					onChange={value => setAttributes({position: value})}
				/>
			</div>
		);
	},
	save(props) {
		const {attributes} = props;
		const {imageUrl, name, position} = attributes;

		return (
			<div className={'peoples-block-item'}>
				{imageUrl && <img src={imageUrl} alt='developer' />}
				<div className='peoples-wrapper'>
					<p className='name'>{name}</p>
					<p className='position'>{position}</p>
				</div>
			</div>
		);
	},
};

registerBlockType(BLOCK_NAME, config);
