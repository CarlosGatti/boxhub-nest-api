import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventUpdateWithoutAssignmentInput } from './csp-porter-assignment-event-update-without-assignment.input';
import { CspPorterAssignmentEventCreateWithoutAssignmentInput } from './csp-porter-assignment-event-create-without-assignment.input';

@InputType()
export class CspPorterAssignmentEventUpsertWithWhereUniqueWithoutAssignmentInput {

    @Field(() => CspPorterAssignmentEventWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentEventUpdateWithoutAssignmentInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventUpdateWithoutAssignmentInput)
    update!: CspPorterAssignmentEventUpdateWithoutAssignmentInput;

    @Field(() => CspPorterAssignmentEventCreateWithoutAssignmentInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventCreateWithoutAssignmentInput)
    create!: CspPorterAssignmentEventCreateWithoutAssignmentInput;
}
