import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';
import './index.scss';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './portfolio-item';

export const BLOCK_NAME = 'kd/portfolio-items';

const config = {
	title: 'Portfolio',
	icon: 'portfolio',
	category: 'sections',
	keywords: ['portfolio'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'},
	},
	edit(props) {
		populateAttributes({}, props);
		return (
			<InnerBlocks
				allowedBlocks={[CHILDREN_BLOCK_NAME]}
				// orientation='horizontal'
				template={[[CHILDREN_BLOCK_NAME, {}]]}
			/>
		);
	},
	save() {
		return (
			<div className={'portfolio-block'}>
				<InnerBlocks.Content />
			</div>
		);
	},
};

registerBlockType(BLOCK_NAME, config);
