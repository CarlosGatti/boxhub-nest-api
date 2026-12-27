import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentEventUpdateInput } from './csp-porter-assignment-event-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';

@ArgsType()
export class UpdateOneCspPorterAssignmentEventArgs {

    @Field(() => CspPorterAssignmentEventUpdateInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventUpdateInput)
    data!: CspPorterAssignmentEventUpdateInput;

    @Field(() => CspPorterAssignmentEventWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>;
}
