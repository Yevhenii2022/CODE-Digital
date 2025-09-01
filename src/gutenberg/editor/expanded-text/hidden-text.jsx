import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'klik/expanded-hidden-text'

const config = {
	title: 'Hidden text',
	icon: 'hidden',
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
				<h2>Hidden text:</h2>
				<InnerBlocks
					template={[
						['core/paragraph', {placeholder: 'Enter hidden content...'}]
					]}
					templateLock={false}
				/>
			</div>
		)
	},
	save() {
		return (
			<div className="hidden-p">
				<InnerBlocks.Content/>
			</div>
		);
	}
}
registerBlockType(BLOCK_NAME, config);
