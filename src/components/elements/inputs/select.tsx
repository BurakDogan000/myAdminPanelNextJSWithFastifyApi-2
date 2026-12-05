import React from 'react';
import Select, { ActionMeta, Props as StateManagerProps } from 'react-select';

export type IComponentInputSelectData<T = any> = {
  label: string;
  value: T;
} & { [key: string]: any };

export type IComponentInputSelectProps<T = any> = {
  title?: string;
  mainDivCustomClassName?: string;
  options?: IComponentInputSelectData<T>[];
  hasAnError?: boolean;
  errorText?: string;
  onChange?: (
    newValue: T[] | T | null,
    action: ActionMeta<IComponentInputSelectData<T>>
  ) => void;
} & Omit<
  StateManagerProps<IComponentInputSelectData<T>>,
  'onChange' | 'options'
>;

const ComponentInputSelect = React.memo(
  React.forwardRef<any, IComponentInputSelectProps>((props, ref) => {
    return (
      <div
        className={`theme-input static ${props.mainDivCustomClassName ?? ''}`}
      >
        <span className="label">{props.title}</span>
        <label className={`field ${props.hasAnError ? 'error' : ''}`}>
          <Select<IComponentInputSelectData, boolean>
            className="custom-select"
            classNamePrefix="custom-select"
            {...props}
            ref={ref}
            onChange={(newValue, action) => {
              const customNewValue =
                newValue === null
                  ? null
                  : 'value' in newValue
                    ? newValue.value
                    : newValue.map((data) => data.value);
              props.onChange?.(customNewValue, action);
            }}
          />
        </label>
        {props.hasAnError ? (
          <div className="error-text">{props.errorText}</div>
        ) : null}
      </div>
    );
  })
);

export default ComponentInputSelect;
