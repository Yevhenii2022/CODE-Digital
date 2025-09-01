import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'kd/swiper-slider';

const config = {
	title: 'Swiper Slider',
	icon: 'images-alt2',
	category: 'sections',
	keywords: ['swiper', 'slider', 'carousel'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'},
	},
	edit(props) {
		populateAttributes({}, props);
		
		const TEMPLATE = [
			['core/group', {
				className: 'swiper-slide',
			}],
		];
		
		const containerStyle = {
			padding: '15px',
			border: '1px dashed #007cba',
			margin: '10px 0',
			background: '#f9f9f9',
		};
		
		return (
			<div style={containerStyle}>
				<strong>Swiper Slider</strong>
				<InnerBlocks
					allowedBlocks={['core/group']}
					template={TEMPLATE}
					orientation="horizontal"
				/>
			</div>
		);
	},
	save() {
		return (
			<div className="swiper">
				<div className="swiper-controls">
					<div className="swiper-buttons">
						<div className="swiper-button-prev"/>
						<div className="swiper-button-next"/>
					</div>
					<div className="swiper-counter">
						<span className="swiper-current">1</span>/
						<span className="swiper-total">3</span>
					</div>
				</div>
				<div className="swiper-wrapper">
					<InnerBlocks.Content />
				</div>
			</div>
		);
	}
};

registerBlockType(BLOCK_NAME, config);
