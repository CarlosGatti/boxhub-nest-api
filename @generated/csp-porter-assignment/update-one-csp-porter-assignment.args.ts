import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentUpdateInput } from './csp-porter-assignment-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';

@ArgsType()
export class UpdateOneCspPorterAssignmentArgs {

    @Field(() => CspPorterAssignmentUpdateInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateInput)
    data!: CspPorterAssignmentUpdateInput;

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;
}
