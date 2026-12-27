import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateWithoutEndedByInput } from './csp-porter-assignment-create-without-ended-by.input';

@InputType()
export class CspPorterAssignmentCreateOrConnectWithoutEndedByInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentCreateWithoutEndedByInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutEndedByInput)
    create!: CspPorterAssignmentCreateWithoutEndedByInput;
}
