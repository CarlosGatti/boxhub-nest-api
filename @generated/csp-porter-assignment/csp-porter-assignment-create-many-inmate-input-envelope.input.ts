import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateManyInmateInput } from './csp-porter-assignment-create-many-inmate.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentCreateManyInmateInputEnvelope {

    @Field(() => [CspPorterAssignmentCreateManyInmateInput], {nullable:false})
    @Type(() => CspPorterAssignmentCreateManyInmateInput)
    data!: Array<CspPorterAssignmentCreateManyInmateInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
