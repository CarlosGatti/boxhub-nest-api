import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentUpdateWithoutInmateInput } from './csp-porter-assignment-update-without-inmate.input';
import { CspPorterAssignmentCreateWithoutInmateInput } from './csp-porter-assignment-create-without-inmate.input';

@InputType()
export class CspPorterAssignmentUpsertWithWhereUniqueWithoutInmateInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentUpdateWithoutInmateInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateWithoutInmateInput)
    update!: CspPorterAssignmentUpdateWithoutInmateInput;

    @Field(() => CspPorterAssignmentCreateWithoutInmateInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutInmateInput)
    create!: CspPorterAssignmentCreateWithoutInmateInput;
}
