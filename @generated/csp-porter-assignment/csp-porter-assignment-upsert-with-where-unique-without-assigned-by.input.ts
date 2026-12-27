import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentUpdateWithoutAssignedByInput } from './csp-porter-assignment-update-without-assigned-by.input';
import { CspPorterAssignmentCreateWithoutAssignedByInput } from './csp-porter-assignment-create-without-assigned-by.input';

@InputType()
export class CspPorterAssignmentUpsertWithWhereUniqueWithoutAssignedByInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentUpdateWithoutAssignedByInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateWithoutAssignedByInput)
    update!: CspPorterAssignmentUpdateWithoutAssignedByInput;

    @Field(() => CspPorterAssignmentCreateWithoutAssignedByInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutAssignedByInput)
    create!: CspPorterAssignmentCreateWithoutAssignedByInput;
}
