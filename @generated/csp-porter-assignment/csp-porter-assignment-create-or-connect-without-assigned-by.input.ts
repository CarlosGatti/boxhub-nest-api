import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateWithoutAssignedByInput } from './csp-porter-assignment-create-without-assigned-by.input';

@InputType()
export class CspPorterAssignmentCreateOrConnectWithoutAssignedByInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentCreateWithoutAssignedByInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutAssignedByInput)
    create!: CspPorterAssignmentCreateWithoutAssignedByInput;
}
