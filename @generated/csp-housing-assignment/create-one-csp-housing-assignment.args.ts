import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateInput } from './csp-housing-assignment-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspHousingAssignmentArgs {

    @Field(() => CspHousingAssignmentCreateInput, {nullable:false})
    @Type(() => CspHousingAssignmentCreateInput)
    data!: CspHousingAssignmentCreateInput;
}
