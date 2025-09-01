import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {RichText} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'kd/why-choose-item';

const config = {
	title: 'Why Choose Block Item',
	icon: 'book-alt',
	category: 'layout',
	parent: ['kd/why-choose-items'],
	keywords: ['service'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'},
		title: {type: 'string'},
		description: {type: 'string'},
	},
	edit(props) {
		populateAttributes({}, props);
		const {setAttributes, attributes} = props;
		const {title, description} = attributes;
		return (
			<div>
				<RichText
					tagName='h3'
					key='title'
					value={title}
					placeholder='Title'
					onChange={(value) => setAttributes({title: value})}
				/>
				<RichText
					tagName='p'
					key='description'
					value={description}
					placeholder='Description'
					onChange={(value) => setAttributes({description: value})}
				/>
			</div>
		)
	},
	save(props) {
		return <div className={'why-choose-item'}>
			<p className="title" dangerouslySetInnerHTML={{__html: props.attributes.title}}/>
			<p className="description" dangerouslySetInnerHTML={{__html: props.attributes.description}}/>
		</div>
	}
}

registerBlockType(BLOCK_NAME, config);
