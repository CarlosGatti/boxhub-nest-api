import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationStatus } from './csp-deescalation-status.enum';
import { NestedEnumCspDeescalationStatusWithAggregatesFilter } from './nested-enum-csp-deescalation-status-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspDeescalationStatusFilter } from './nested-enum-csp-deescalation-status-filter.input';

@InputType()
export class EnumCspDeescalationStatusWithAggregatesFilter {

    @Field(() => CspDeescalationStatus, {nullable:true})
    equals?: keyof typeof CspDeescalationStatus;

    @Field(() => [CspDeescalationStatus], {nullable:true})
    in?: Array<keyof typeof CspDeescalationStatus>;

    @Field(() => [CspDeescalationStatus], {nullable:true})
    notIn?: Array<keyof typeof CspDeescalationStatus>;

    @Field(() => NestedEnumCspDeescalationStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspDeescalationStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspDeescalationStatusFilter, {nullable:true})
    _min?: NestedEnumCspDeescalationStatusFilter;

    @Field(() => NestedEnumCspDeescalationStatusFilter, {nullable:true})
    _max?: NestedEnumCspDeescalationStatusFilter;
}
