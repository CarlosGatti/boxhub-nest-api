import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationStatus } from './csp-deescalation-status.enum';
import { NestedEnumCspDeescalationStatusNullableWithAggregatesFilter } from './nested-enum-csp-deescalation-status-nullable-with-aggregates-filter.input';
import { NestedIntNullableFilter } from './nested-int-nullable-filter.input';
import { NestedEnumCspDeescalationStatusNullableFilter } from './nested-enum-csp-deescalation-status-nullable-filter.input';

@InputType()
export class EnumCspDeescalationStatusNullableWithAggregatesFilter {

    @Field(() => CspDeescalationStatus, {nullable:true})
    equals?: keyof typeof CspDeescalationStatus;

    @Field(() => [CspDeescalationStatus], {nullable:true})
    in?: Array<keyof typeof CspDeescalationStatus>;

    @Field(() => [CspDeescalationStatus], {nullable:true})
    notIn?: Array<keyof typeof CspDeescalationStatus>;

    @Field(() => NestedEnumCspDeescalationStatusNullableWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspDeescalationStatusNullableWithAggregatesFilter;

    @Field(() => NestedIntNullableFilter, {nullable:true})
    _count?: NestedIntNullableFilter;

    @Field(() => NestedEnumCspDeescalationStatusNullableFilter, {nullable:true})
    _min?: NestedEnumCspDeescalationStatusNullableFilter;

    @Field(() => NestedEnumCspDeescalationStatusNullableFilter, {nullable:true})
    _max?: NestedEnumCspDeescalationStatusNullableFilter;
}
