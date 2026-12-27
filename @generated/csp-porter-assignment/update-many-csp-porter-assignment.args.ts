import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentUpdateManyMutationInput } from './csp-porter-assignment-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';

@ArgsType()
export class UpdateManyCspPorterAssignmentArgs {

    @Field(() => CspPorterAssignmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateManyMutationInput)
    data!: CspPorterAssignmentUpdateManyMutationInput;

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereInput)
    where?: CspPorterAssignmentWhereInput;
}
