import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateInput } from './csp-porter-assignment-create.input';
import { CspPorterAssignmentUpdateInput } from './csp-porter-assignment-update.input';

@ArgsType()
export class UpsertOneCspPorterAssignmentArgs {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentCreateInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateInput)
    create!: CspPorterAssignmentCreateInput;

    @Field(() => CspPorterAssignmentUpdateInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateInput)
    update!: CspPorterAssignmentUpdateInput;
}
