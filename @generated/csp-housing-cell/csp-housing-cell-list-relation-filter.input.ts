import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingCellWhereInput } from './csp-housing-cell-where.input';

@InputType()
export class CspHousingCellListRelationFilter {

    @Field(() => CspHousingCellWhereInput, {nullable:true})
    every?: CspHousingCellWhereInput;

    @Field(() => CspHousingCellWhereInput, {nullable:true})
    some?: CspHousingCellWhereInput;

    @Field(() => CspHousingCellWhereInput, {nullable:true})
    none?: CspHousingCellWhereInput;
}
