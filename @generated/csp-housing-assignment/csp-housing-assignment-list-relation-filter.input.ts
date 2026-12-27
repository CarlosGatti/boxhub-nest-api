import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentWhereInput } from './csp-housing-assignment-where.input';

@InputType()
export class CspHousingAssignmentListRelationFilter {

    @Field(() => CspHousingAssignmentWhereInput, {nullable:true})
    every?: CspHousingAssignmentWhereInput;

    @Field(() => CspHousingAssignmentWhereInput, {nullable:true})
    some?: CspHousingAssignmentWhereInput;

    @Field(() => CspHousingAssignmentWhereInput, {nullable:true})
    none?: CspHousingAssignmentWhereInput;
}
