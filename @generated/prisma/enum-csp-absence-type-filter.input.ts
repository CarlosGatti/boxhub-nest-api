import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAbsenceType } from './csp-absence-type.enum';
import { NestedEnumCspAbsenceTypeFilter } from './nested-enum-csp-absence-type-filter.input';

@InputType()
export class EnumCspAbsenceTypeFilter {

    @Field(() => CspAbsenceType, {nullable:true})
    equals?: keyof typeof CspAbsenceType;

    @Field(() => [CspAbsenceType], {nullable:true})
    in?: Array<keyof typeof CspAbsenceType>;

    @Field(() => [CspAbsenceType], {nullable:true})
    notIn?: Array<keyof typeof CspAbsenceType>;

    @Field(() => NestedEnumCspAbsenceTypeFilter, {nullable:true})
    not?: NestedEnumCspAbsenceTypeFilter;
}
