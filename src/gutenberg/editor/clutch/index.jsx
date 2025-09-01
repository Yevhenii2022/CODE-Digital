import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import './index.scss';

export const BLOCK_NAME = 'kd/clutch';

const HTML_BLOCK_TEMPLATE = [
	['core/html'],
	['core/html'],
	['core/html'],
	['core/html'],
];

const config = {
	title: 'Clutch',
	icon: 'editor-code',
	category: 'layout',
	supports: {
		customClassName: false,
		className: false,
		align: false,
		html: false,
		anchor: false,
		reusable: true,
	},
	attributes: {},
	edit() {
		return (
			<div className="clutch">
				<InnerBlocks
					allowedBlocks={['core/html']}
					template={HTML_BLOCK_TEMPLATE}
					templateLock={false}
				/>
			</div>
		);
	},
	save() {
		return (
			<div className="clutch">
				<InnerBlocks.Content/>
			</div>
		);
	},
};

registerBlockType(BLOCK_NAME, config);
