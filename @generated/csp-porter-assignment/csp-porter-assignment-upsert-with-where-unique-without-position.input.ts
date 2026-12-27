import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentUpdateWithoutPositionInput } from './csp-porter-assignment-update-without-position.input';
import { CspPorterAssignmentCreateWithoutPositionInput } from './csp-porter-assignment-create-without-position.input';

@InputType()
export class CspPorterAssignmentUpsertWithWhereUniqueWithoutPositionInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentUpdateWithoutPositionInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateWithoutPositionInput)
    update!: CspPorterAssignmentUpdateWithoutPositionInput;

    @Field(() => CspPorterAssignmentCreateWithoutPositionInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutPositionInput)
    create!: CspPorterAssignmentCreateWithoutPositionInput;
}
