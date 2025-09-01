import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, InspectorControls} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';
import {PanelBody, TextControl} from '@wordpress/components';

import {BLOCK_NAME as HIDDEN_TEXT} from './hidden-text';
import {BLOCK_NAME as VISIBLE_TEXT} from './visible-text';
import './index.scss';

registerBlockType('klik/expanded-text', {
	title: 'Expanded Text',
	icon: 'editor-expand',
	category: 'text',
	keywords: ['expanded'],
	supports: {
		customClassName: true,
		className: true,
		align: true,
		html: true,
		anchor: true,
		reusable: true,
	},
	attributes: {
		instanceId: {type: 'string'},
		hideButtonTitle: {type: 'string', default: 'Hide'},
	},
	edit(props) {
		populateAttributes({}, props);
		const {setAttributes, attributes} = props;
		const {hideButtonTitle} = attributes;
		return (
			<>
				<InspectorControls>
					<PanelBody title='Settings'>
						<TextControl
							label='Hide Button Title'
							value={hideButtonTitle}
							onChange={(value) => setAttributes({hideButtonTitle: value})}
						/>
					</PanelBody>
				</InspectorControls>
				<InnerBlocks template={[
					[VISIBLE_TEXT, {}],
					[HIDDEN_TEXT, {}],
					['core/button', {
						className: 'show-hidden-p',
						text: 'Read more'
					}],
				]}
				templateLock={'true'}
				/>
			</>
		)
	},
	save(props) {
		const {hideButtonTitle} = props.attributes;
		return (
			<div className={'expanded-section'} data-hideBtnTitle={hideButtonTitle}>
				<InnerBlocks.Content/>
			</div>
		);
	}
});
