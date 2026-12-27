import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingAssignmentUpdateManyMutationInput } from './csp-housing-assignment-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentWhereInput } from './csp-housing-assignment-where.input';

@ArgsType()
export class UpdateManyCspHousingAssignmentArgs {

    @Field(() => CspHousingAssignmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CspHousingAssignmentUpdateManyMutationInput)
    data!: CspHousingAssignmentUpdateManyMutationInput;

    @Field(() => CspHousingAssignmentWhereInput, {nullable:true})
    @Type(() => CspHousingAssignmentWhereInput)
    where?: CspHousingAssignmentWhereInput;
}
