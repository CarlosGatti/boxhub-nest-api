import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventCreateInput } from './csp-porter-assignment-event-create.input';
import { CspPorterAssignmentEventUpdateInput } from './csp-porter-assignment-event-update.input';

@ArgsType()
export class UpsertOneCspPorterAssignmentEventArgs {

    @Field(() => CspPorterAssignmentEventWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentEventCreateInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventCreateInput)
    create!: CspPorterAssignmentEventCreateInput;

    @Field(() => CspPorterAssignmentEventUpdateInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventUpdateInput)
    update!: CspPorterAssignmentEventUpdateInput;
}
