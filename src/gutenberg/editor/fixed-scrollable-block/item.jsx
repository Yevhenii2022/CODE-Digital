import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'kd/fixed-scrollable-block-item';

const config = {
	title: 'Scrollable block item',
	icon: 'book-alt',
	category: 'sections',
	parent: ['kd/fixed-scrollable-block', 'kd/fixed-scrollable-block-item-container'],
	keywords: ['Scrollable block item'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'},
	},
	edit(props) {
		populateAttributes({}, props);
		const divStyle = {
			padding: '15px',
			border: '1px solid #fff',
			margin: '10px 0',
			borderRadius: '20px;',
		};
		return (
			<div style={divStyle}>
				<InnerBlocks />
			</div>
		);
	},
	save() {
		return (
			<div className={'scrollable-block-item'}>
				<InnerBlocks.Content />
			</div>
		);
	},
};

registerBlockType(BLOCK_NAME, config);
