import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentUpdateWithoutReplacesAssignmentInput } from './csp-porter-assignment-update-without-replaces-assignment.input';

@InputType()
export class CspPorterAssignmentUpdateWithWhereUniqueWithoutReplacesAssignmentInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentUpdateWithoutReplacesAssignmentInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateWithoutReplacesAssignmentInput)
    data!: CspPorterAssignmentUpdateWithoutReplacesAssignmentInput;
}
