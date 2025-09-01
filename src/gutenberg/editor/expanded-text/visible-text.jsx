import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'klik/expanded-visible-text'

const config = {
	title: 'Visible text',
	icon: 'visibility',
	category: 'text',
	parent: ['klik/expanded-text'],
	supports: {
		customClassName: true,
		className: true,
		align: true,
		html: true,
		anchor: true,
		reusable: true,
	},
	attributes: {
		instanceId: {type: 'string'}
	},
	edit(props) {
		populateAttributes({}, props);
		return (
			<div className={'wrapper'}>
				<h2>Visible text:</h2>
				<InnerBlocks
					template={[
						['core/paragraph', {placeholder: 'Enter visible content...'}]
					]}
					templateLock={false}
				/>
			</div>
		)
	},
	save() {
		return (
			<InnerBlocks.Content/>
		);
	}
}
registerBlockType(BLOCK_NAME, config);
