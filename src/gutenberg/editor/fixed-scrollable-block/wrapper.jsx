import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, RichText} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './item';
import {BLOCK_NAME as CHILDREN_BLOCK_NAME_2} from './container';

export const BLOCK_NAME = 'kd/fixed-scrollable-block';

const config = {
	title: 'Fixed scrollable block',
	icon: 'image-flip-vertical',
	category: 'sections',
	keywords: ['fFixed scrollable block'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'},
		blockTitle: {type: 'string'},
		blockDescription: {type: 'string'},
	},
	edit(props) {
		populateAttributes({}, props);
		const {setAttributes, attributes} = props;
		const {blockTitle, blockDescription} = attributes;

		const divStyle = {
			padding: '15px',
			border: '1px solid #fff',
			margin: '10px 0',
		};
		return (
			<div style={divStyle}>
				<RichText
					tagName='h2'
					key='blockTitle'
					value={blockTitle}
					placeholder='Block Title'
					onChange={value => setAttributes({blockTitle: value})}
				/>
				<RichText
					tagName='p'
					key='blockDescription'
					value={blockDescription}
					placeholder='Block Description'
					onChange={value => setAttributes({blockDescription: value})}
				/>
				<InnerBlocks
					allowedBlocks={[CHILDREN_BLOCK_NAME, CHILDREN_BLOCK_NAME_2]}
					template={[[CHILDREN_BLOCK_NAME, {}]]}
				/>
			</div>
		);
	},
	save() {
		return (
			<div className={'scrollable-block'}>
				<div className='container scrollable-block-container'>
					<InnerBlocks.Content />
				</div>
			</div>
		);
	},
};

registerBlockType(BLOCK_NAME, config);
