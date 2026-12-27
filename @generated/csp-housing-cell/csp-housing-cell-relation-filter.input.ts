import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingCellWhereInput } from './csp-housing-cell-where.input';

@InputType()
export class CspHousingCellRelationFilter {

    @Field(() => CspHousingCellWhereInput, {nullable:true})
    is?: CspHousingCellWhereInput;

    @Field(() => CspHousingCellWhereInput, {nullable:true})
    isNot?: CspHousingCellWhereInput;
}
