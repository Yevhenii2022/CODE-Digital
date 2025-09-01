import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './faq';

export const BLOCK_NAME = 'kd/faq-items';

const config = {
	title: 'FAQ',
	icon: 'editor-help',
	category: 'sections',
	keywords: ['faqs'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'}
	},
	edit(props) {
		populateAttributes({}, props);
		return (
			<InnerBlocks
				allowedBlocks={[CHILDREN_BLOCK_NAME]}
				template={[
					[CHILDREN_BLOCK_NAME, {}],
				]}
			/>
		)
	},
	save() {
		return (
			<div className={'faq-block'}>
				<InnerBlocks.Content/>
			</div>
		);
	}
}
registerBlockType(BLOCK_NAME, config);
