import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';
import './index.scss';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './team-item';

export const BLOCK_NAME = 'kd/team-items';

const config = {
	title: 'Our team',
	icon: 'buddicons-groups',
	category: 'sections',
	keywords: ['faqs'],
	supports: {
		customClassName: false,
		className: false,
		align: false,
		html: false,
	},
	attributes: {
		instanceId: {type: 'string'}
	},
	edit(props) {
		populateAttributes({}, props);
		return (
			<InnerBlocks
				allowedBlocks={[CHILDREN_BLOCK_NAME]}
				orientation="horizontal"
				template={[
					[CHILDREN_BLOCK_NAME, {}],
				]}
			/>
		)
	},
	save() {
		return (
			<div className={'team-items flex'}>
				<InnerBlocks.Content/>
			</div>
		);
	}
}
registerBlockType(BLOCK_NAME, config);
