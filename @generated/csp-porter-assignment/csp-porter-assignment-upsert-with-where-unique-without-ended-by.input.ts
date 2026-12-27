import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentUpdateWithoutEndedByInput } from './csp-porter-assignment-update-without-ended-by.input';
import { CspPorterAssignmentCreateWithoutEndedByInput } from './csp-porter-assignment-create-without-ended-by.input';

@InputType()
export class CspPorterAssignmentUpsertWithWhereUniqueWithoutEndedByInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentUpdateWithoutEndedByInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateWithoutEndedByInput)
    update!: CspPorterAssignmentUpdateWithoutEndedByInput;

    @Field(() => CspPorterAssignmentCreateWithoutEndedByInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutEndedByInput)
    create!: CspPorterAssignmentCreateWithoutEndedByInput;
}
