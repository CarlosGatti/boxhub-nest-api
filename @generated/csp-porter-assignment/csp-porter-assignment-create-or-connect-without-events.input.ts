import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateWithoutEventsInput } from './csp-porter-assignment-create-without-events.input';

@InputType()
export class CspPorterAssignmentCreateOrConnectWithoutEventsInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentCreateWithoutEventsInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutEventsInput)
    create!: CspPorterAssignmentCreateWithoutEventsInput;
}
