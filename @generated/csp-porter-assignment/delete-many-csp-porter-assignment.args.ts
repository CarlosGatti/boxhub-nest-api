import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspPorterAssignmentArgs {

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereInput)
    where?: CspPorterAssignmentWhereInput;
}
