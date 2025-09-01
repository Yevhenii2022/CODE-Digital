import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'kd/team-item'

const PERSON_TEMPLATE = [
	['core/image', {}],
	['core/paragraph', {placeholder: 'Name'}],
	['core/paragraph', {placeholder: 'Position'}],
];

const config = {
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
		reusable: true,
	},
	attributes: {
		instanceId: {type: 'string'}
	},
	edit(props) {
		populateAttributes({}, props);
		return (
			<InnerBlocks
				template={PERSON_TEMPLATE}
				templateLock="all"/>
		)
	},
	save() {
		return (
			<div className={'team-item'}>
				<InnerBlocks.Content/>
			</div>
		);
	}
}
registerBlockType(BLOCK_NAME, config);
