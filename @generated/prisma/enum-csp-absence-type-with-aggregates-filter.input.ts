import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAbsenceType } from './csp-absence-type.enum';
import { NestedEnumCspAbsenceTypeWithAggregatesFilter } from './nested-enum-csp-absence-type-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspAbsenceTypeFilter } from './nested-enum-csp-absence-type-filter.input';

@InputType()
export class EnumCspAbsenceTypeWithAggregatesFilter {

    @Field(() => CspAbsenceType, {nullable:true})
    equals?: keyof typeof CspAbsenceType;

    @Field(() => [CspAbsenceType], {nullable:true})
    in?: Array<keyof typeof CspAbsenceType>;

    @Field(() => [CspAbsenceType], {nullable:true})
    notIn?: Array<keyof typeof CspAbsenceType>;

    @Field(() => NestedEnumCspAbsenceTypeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspAbsenceTypeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspAbsenceTypeFilter, {nullable:true})
    _min?: NestedEnumCspAbsenceTypeFilter;

    @Field(() => NestedEnumCspAbsenceTypeFilter, {nullable:true})
    _max?: NestedEnumCspAbsenceTypeFilter;
}
