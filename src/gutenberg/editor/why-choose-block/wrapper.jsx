import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, RichText} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';
import './index.scss';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './item';

export const BLOCK_NAME = 'kd/why-choose-items';

const config = {
	title: 'Why Choose Block',
	icon: 'block-default',
	category: 'layout',
	keywords: ['review'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'},
		blockTitle: {type: 'string'}
	},
	edit: (props) => {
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
				<InnerBlocks
					allowedBlocks={[CHILDREN_BLOCK_NAME]}
					template={[[CHILDREN_BLOCK_NAME, {}]]}
				/>
			</>
		);
	},
	save(props) {
		return (
			<section className={'why-choose-block'}>
				<h2 dangerouslySetInnerHTML={{__html: props.attributes.blockTitle}}/>
				<div className="why-choose-block flex flex-align-center">
					<InnerBlocks.Content/>
				</div>
			</section>
		)
	}
};

registerBlockType(BLOCK_NAME, config);
