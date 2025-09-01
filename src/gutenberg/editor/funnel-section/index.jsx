import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

import './index.scss';

export const BLOCK_NAME = 'kd/section-funnel';

const config = {
	title: 'Funnel Animation Section',
	icon: 'embed-photo',
	category: 'sections',
	keywords: ['funnel', 'section'],
	supports: {
		customClassName: false,
		className: false,
		align: false,
		html: false,
		anchor: false,
		reusable: false,
	},
	attributes: {
		instanceId: {type: 'string'},
	},
	edit(props) {
		populateAttributes({}, props);
		return (
			<>
				<InnerBlocks/>
			</>
		)
	},
	save() {
		const imageBasePath = '/wp-content/themes/klikdigital-theme/src/images';
		return <div className='scrolling-funnel'>
			<div className="container">
				<div className="leads" id="funnel-leads">
					{[...Array(7).keys()].map(i => (
						<img key={i} src={`${imageBasePath}/svg/lead.svg`} alt={`lead-${i + 1}`}/>
					))}
				</div>
				<div className="funnel" id="funnel">
					<img src={`${imageBasePath}/funnel.png`} alt="funnel"/>
				</div>
				<div className="coins">
					{[...Array(4).keys()].map(i => (
						<img key={i} src={`${imageBasePath}/svg/coin.svg`} alt={`coin-${i + 1}`}/>
					))}
				</div>
			</div>
			<div className="inner_block">
				<InnerBlocks.Content/>
			</div>
		</div>
	}
};
registerBlockType(BLOCK_NAME, config);
