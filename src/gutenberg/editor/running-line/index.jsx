import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, RichText} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

import './index.scss';

export const BLOCK_NAME = 'kd/running-line';

const config = {
	title: 'Running Line',
	icon: 'slides',
	category: 'layout',
	keywords: ['running', 'line'],
	supports: {
		customClassName: false,
		className: false,
		align: false,
		html: false,
		anchor: false,
		reusable: true,
	},
	attributes: {
		instanceId: {type: 'string'},
		blockTitle: {type: 'string'}
	},
	edit(props) {
		populateAttributes({}, props);
		const {setAttributes, attributes} = props;
		const {blockTitle} = attributes;
		return (
			<>
				<RichText
					tagName='h2'
					key='blockTitle'
					value={blockTitle}
					placeholder='Block Title'
					onChange={(value) => setAttributes({blockTitle: value})}
				/>
				<InnerBlocks template={['core/button']} allowedBlocks={['core/button', 'core/image']}/>
			</>
		)
	},
	save(props) {
		return <div className='running-line'>
			<p>{props.attributes.blockTitle}</p>
			<div className="running-line_wrapper">
				<InnerBlocks.Content/>
			</div>
		</div>
	}
};

registerBlockType(BLOCK_NAME, config);
