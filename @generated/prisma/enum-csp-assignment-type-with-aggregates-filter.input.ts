import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAssignmentType } from './csp-assignment-type.enum';
import { NestedEnumCspAssignmentTypeWithAggregatesFilter } from './nested-enum-csp-assignment-type-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspAssignmentTypeFilter } from './nested-enum-csp-assignment-type-filter.input';

@InputType()
export class EnumCspAssignmentTypeWithAggregatesFilter {

    @Field(() => CspAssignmentType, {nullable:true})
    equals?: keyof typeof CspAssignmentType;

    @Field(() => [CspAssignmentType], {nullable:true})
    in?: Array<keyof typeof CspAssignmentType>;

    @Field(() => [CspAssignmentType], {nullable:true})
    notIn?: Array<keyof typeof CspAssignmentType>;

    @Field(() => NestedEnumCspAssignmentTypeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspAssignmentTypeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspAssignmentTypeFilter, {nullable:true})
    _min?: NestedEnumCspAssignmentTypeFilter;

    @Field(() => NestedEnumCspAssignmentTypeFilter, {nullable:true})
    _max?: NestedEnumCspAssignmentTypeFilter;
}
