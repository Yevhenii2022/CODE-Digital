import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InspectorControls} from '@wordpress/block-editor';
import {PanelBody, TextControl} from '@wordpress/components';

const BLOCK_NAME = 'custom/countdown-timer';

const CountdownBlock = {
	title: 'Countdown Timer',
	icon: 'clock',
	category: 'widgets',
	keywords: ['countdown', 'timer', 'clock'],
	supports: {},
	attributes: {
		year: {type: 'string', default: '2024'},
		month: {type: 'string', default: '10'},
		day: {type: 'string', default: '1'},
		hour: {type: 'string', default: '14'},
		minute: {type: 'string', default: '0'},
		second: {type: 'string', default: '0'},
	},
	edit: (props) => {
		const {attributes, setAttributes} = props;
		const {year, month, day, hour, minute, second} = attributes;
		return (
			<div>
				<InspectorControls>
					<PanelBody title='Countdown Settings'>
						<TextControl
							label='Year'
							value={year}
							onChange={(value) => setAttributes({year: value})}
							type='text'
						/>
						<TextControl
							label='Month'
							value={month}
							onChange={(value) => setAttributes({month: value})}
							type='text'
						/>
						<TextControl
							label='Day'
							value={day}
							onChange={(value) => setAttributes({day: value})}
							type='text'
						/>
						<TextControl
							label='Hour'
							value={hour}
							onChange={(value) => setAttributes({hour: value})}
							type='text'
						/>
						<TextControl
							label='Minute'
							value={minute}
							onChange={(value) => setAttributes({minute: value})}
							type='text'
						/>
						<TextControl
							label='Second'
							value={second}
							onChange={(value) => setAttributes({second: value})}
							type='text'
						/>
					</PanelBody>
				</InspectorControls>
				<div>
					<p>{`Countdown Timer: ${year}/${month}/${day} ${hour}:${minute}:${second}`}</p>
				</div>
			</div>
		);
	},
	save: (props) => {
		const {attributes} = props;
		const {year, month, day, hour, minute, second} = attributes;
		return (
			<div>
				<div
					className='countdown-timer'
					data-year={year}
					data-month={month}
					data-day={day}
					data-hour={hour}
					data-minute={minute}
					data-second={second}
				/>
			</div>
		);
	},
};

registerBlockType(BLOCK_NAME, CountdownBlock);
