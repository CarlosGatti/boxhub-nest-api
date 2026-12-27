import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventUpdateWithoutAssignmentInput } from './csp-porter-assignment-event-update-without-assignment.input';

@InputType()
export class CspPorterAssignmentEventUpdateWithWhereUniqueWithoutAssignmentInput {

    @Field(() => CspPorterAssignmentEventWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentEventUpdateWithoutAssignmentInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventUpdateWithoutAssignmentInput)
    data!: CspPorterAssignmentEventUpdateWithoutAssignmentInput;
}
