import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAbsenceType } from './csp-absence-type.enum';

@InputType()
export class NestedEnumCspAbsenceTypeFilter {

    @Field(() => CspAbsenceType, {nullable:true})
    equals?: keyof typeof CspAbsenceType;

    @Field(() => [CspAbsenceType], {nullable:true})
    in?: Array<keyof typeof CspAbsenceType>;

    @Field(() => [CspAbsenceType], {nullable:true})
    notIn?: Array<keyof typeof CspAbsenceType>;

    @Field(() => NestedEnumCspAbsenceTypeFilter, {nullable:true})
    not?: NestedEnumCspAbsenceTypeFilter;
}
