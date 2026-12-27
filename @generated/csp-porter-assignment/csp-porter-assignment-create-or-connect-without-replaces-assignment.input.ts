import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateWithoutReplacesAssignmentInput } from './csp-porter-assignment-create-without-replaces-assignment.input';

@InputType()
export class CspPorterAssignmentCreateOrConnectWithoutReplacesAssignmentInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentCreateWithoutReplacesAssignmentInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutReplacesAssignmentInput)
    create!: CspPorterAssignmentCreateWithoutReplacesAssignmentInput;
}
