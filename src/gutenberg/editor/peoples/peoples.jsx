import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';
import './index.scss';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './person';

export const BLOCK_NAME = 'kd/peoples';

const config = {
	title: 'Peoples',
	icon: 'groups',
	category: 'sections',
	keywords: ['peoples'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'},
	},
	edit(props) {
		populateAttributes({}, props);
		return (
			<InnerBlocks allowedBlocks={[CHILDREN_BLOCK_NAME]} template={[[CHILDREN_BLOCK_NAME, {}]]} />
		);
	},
	save() {
		return (
			<div className={'peoples-block'}>
				<InnerBlocks.Content />
			</div>
		);
	},
};

registerBlockType(BLOCK_NAME, config);
