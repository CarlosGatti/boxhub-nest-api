import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingAssignmentWhereInput } from './csp-housing-assignment-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspHousingAssignmentArgs {

    @Field(() => CspHousingAssignmentWhereInput, {nullable:true})
    @Type(() => CspHousingAssignmentWhereInput)
    where?: CspHousingAssignmentWhereInput;
}
